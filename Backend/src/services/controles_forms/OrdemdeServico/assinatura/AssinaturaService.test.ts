import { describe, it, expect, vi } from 'vitest'

vi.mock('../../../../prisma', () => ({ default: { ordemdeServico: {} } }))

import { AssinaturaService, OrdemAssinaturaRepository } from './AssinaturaService'
import { makeAssinaturaController } from '../../../../controllers/controles_forms/OrdemdeServico/assinatura/saveAssinatura'

const BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANS='
const LEGADO = 'https://res.cloudinary.com/demo/image/upload/v1/assinaturas_ordem/x.jpg'

function makeFakeStorage() {
  const storage = {
    upload: vi.fn(async (...args: [Buffer | string, string, string]) => ({ key: args[1] })),
    delete: vi.fn(),
    getSignedUrl: vi.fn(async (key: string) => `https://signed.example/${key}`),
    markerFor: vi.fn((key: string) => `s3://bucket/${key}`),
  }
  return { storage, provider: vi.fn(() => storage) }
}

function makeRepository(ordem: Awaited<ReturnType<OrdemAssinaturaRepository['findUnique']>>) {
  return {
    findUnique: vi.fn().mockResolvedValue(ordem),
    update: vi.fn().mockResolvedValue({}),
  }
}

function makeRes() {
  const res: any = {}
  res.status = vi.fn(() => res)
  res.json = vi.fn(() => res)
  return res
}

describe('AssinaturaService.salvar', () => {
  it('sobe pro S3, grava marcador + chave e devolve URL pré-assinada', async () => {
    const { storage, provider } = makeFakeStorage()
    const repository = makeRepository({ id: 'os-1', assinaturaDigital: null, assinaturaDigitalKey: null })
    const service = new AssinaturaService(repository, provider)

    const url = await service.salvar('os-1', BASE64)

    const [body, key, contentType] = storage.upload.mock.calls[0]
    expect(Buffer.isBuffer(body)).toBe(true)
    expect(key).toMatch(/^ordens\/os-1\/assinaturas\/[0-9a-f-]{36}\.png$/)
    expect(contentType).toBe('image/png')
    expect(repository.update).toHaveBeenCalledWith({
      where: { id: 'os-1' },
      data: { assinaturaDigital: `s3://bucket/${key}`, assinaturaDigitalKey: key },
    })
    expect(url).toBe(`https://signed.example/${key}`)
  })

  it('lança erro e não sobe nada se a OS não existe', async () => {
    const { storage, provider } = makeFakeStorage()
    const service = new AssinaturaService(makeRepository(null), provider)

    await expect(service.salvar('nao-existe', BASE64)).rejects.toThrow('Ordem de serviço não encontrada')
    expect(storage.upload).not.toHaveBeenCalled()
  })

  it('rejeita assinatura que não é data URL de imagem', async () => {
    const { storage, provider } = makeFakeStorage()
    const repository = makeRepository({ id: 'os-1', assinaturaDigital: null, assinaturaDigitalKey: null })
    const service = new AssinaturaService(repository, provider)

    await expect(service.salvar('os-1', 'nao-e-base64')).rejects.toThrow('data URL')
    expect(storage.upload).not.toHaveBeenCalled()
    expect(repository.update).not.toHaveBeenCalled()
  })
})

describe('AssinaturaService.buscar', () => {
  it('assinatura nova → URL pré-assinada', async () => {
    const { provider } = makeFakeStorage()
    const service = new AssinaturaService(
      makeRepository({ id: 'os-1', assinaturaDigital: 's3://bucket/k.png', assinaturaDigitalKey: 'k.png' }),
      provider,
    )
    expect(await service.buscar('os-1')).toBe('https://signed.example/k.png')
  })

  it('assinatura legada → URL do Cloudinary intacta, sem tocar no S3', async () => {
    const { provider } = makeFakeStorage()
    const service = new AssinaturaService(
      makeRepository({ id: 'os-1', assinaturaDigital: LEGADO, assinaturaDigitalKey: null }),
      provider,
    )
    expect(await service.buscar('os-1')).toBe(LEGADO)
    expect(provider).not.toHaveBeenCalled()
  })

  it('sem assinatura → null', async () => {
    const { provider } = makeFakeStorage()
    const service = new AssinaturaService(
      makeRepository({ id: 'os-1', assinaturaDigital: null, assinaturaDigitalKey: null }),
      provider,
    )
    expect(await service.buscar('os-1')).toBeNull()
  })
})

describe('AssinaturaController', () => {
  it('PATCH responde { assinatura: <url> }', async () => {
    const { provider } = makeFakeStorage()
    const service = new AssinaturaService(
      makeRepository({ id: 'os-1', assinaturaDigital: null, assinaturaDigitalKey: null }),
      provider,
    )
    const controller = makeAssinaturaController(service)
    const res = makeRes()

    await controller.atualizar({ params: { id: 'os-1' }, body: { assinaturaBase64: BASE64 } } as any, res)

    expect(res.json.mock.calls[0][0].assinatura).toMatch(/^https:\/\/signed\.example\/ordens\/os-1\/assinaturas\//)
  })

  it('PATCH sem assinatura → 400', async () => {
    const controller = makeAssinaturaController(new AssinaturaService(makeRepository(null), makeFakeStorage().provider))
    const res = makeRes()

    await controller.atualizar({ params: { id: 'os-1' }, body: {} } as any, res)

    expect(res.status).toHaveBeenCalledWith(400)
  })

  it('PATCH em OS inexistente → 400 (mesmo código de antes)', async () => {
    const controller = makeAssinaturaController(new AssinaturaService(makeRepository(null), makeFakeStorage().provider))
    const res = makeRes()
    vi.spyOn(console, 'error').mockImplementation(() => {})

    await controller.atualizar({ params: { id: 'x' }, body: { assinaturaBase64: BASE64 } } as any, res)

    expect(res.status).toHaveBeenCalledWith(400)
  })

  it('GET devolve a URL legada e 404 quando a OS não existe', async () => {
    const legado = makeAssinaturaController(
      new AssinaturaService(makeRepository({ id: 'os-1', assinaturaDigital: LEGADO, assinaturaDigitalKey: null }), makeFakeStorage().provider),
    )
    const res = makeRes()
    await legado.buscar({ params: { ordemId: 'os-1' } } as any, res)
    expect(res.json).toHaveBeenCalledWith({ assinatura: LEGADO })

    const inexistente = makeAssinaturaController(new AssinaturaService(makeRepository(null), makeFakeStorage().provider))
    const res404 = makeRes()
    await inexistente.buscar({ params: { ordemId: 'x' } } as any, res404)
    expect(res404.status).toHaveBeenCalledWith(404)
  })
})
