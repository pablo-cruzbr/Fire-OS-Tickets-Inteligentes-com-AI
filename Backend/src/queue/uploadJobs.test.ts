import { describe, it, expect, vi } from 'vitest'

vi.mock('../prisma', () => ({ default: { fotoOrdemServico: { create: vi.fn() } } }))

import { processarUploadDemo, processarUploadFotoOS } from './uploadJobs'

function makeFakeStorage() {
  const storage = {
    upload: vi.fn(async (...args: [Buffer | string, string, string]) => ({ key: args[1] })),
    delete: vi.fn(),
    getSignedUrl: vi.fn(async (key: string) => `https://signed/${key}`),
    markerFor: vi.fn((key: string) => `s3://bucket/${key}`),
  }
  return { storage, provider: () => storage }
}

describe('processarUploadFotoOS', () => {
  it('sobe o arquivo temporário pro S3 e grava storageKey + marcador s3:// no banco', async () => {
    const { storage, provider } = makeFakeStorage()
    const fotoRepository = { create: vi.fn().mockResolvedValue({ id: 'foto-1' }) }

    const foto = await processarUploadFotoOS(
      { id: 'job-1', data: { ordemdeServico_id: 'os-1', tempFilePath: '/tmp/tmp-123', mimetype: 'image/png', fileName: 'x.png' } },
      { storage: provider, fotoRepository },
    )

    expect(foto).toEqual({ id: 'foto-1' })
    const [body, key, contentType] = storage.upload.mock.calls[0]
    expect(body).toBe('/tmp/tmp-123')
    expect(key).toMatch(/^ordens\/os-1\/fotos\/[0-9a-f-]{36}\.png$/)
    expect(contentType).toBe('image/png')
    expect(fotoRepository.create).toHaveBeenCalledWith({
      data: { url: `s3://bucket/${key}`, storageKey: key, ordemdeServico_id: 'os-1' },
    })
  })

  it('job antigo sem mimetype/fileName cai em image/jpeg', async () => {
    const { storage, provider } = makeFakeStorage()
    const fotoRepository = { create: vi.fn().mockResolvedValue({ id: 'foto-1' }) }

    await processarUploadFotoOS(
      { data: { ordemdeServico_id: 'os-1', tempFilePath: '/tmp/tmp-123' } },
      { storage: provider, fotoRepository },
    )

    expect(storage.upload.mock.calls[0][1]).toMatch(/\.jpg$/)
    expect(storage.upload.mock.calls[0][2]).toBe('image/jpeg')
  })

  it('não grava no banco se o upload falhar (o BullMQ tenta de novo)', async () => {
    const { storage, provider } = makeFakeStorage()
    storage.upload.mockRejectedValue(new Error('network'))
    const fotoRepository = { create: vi.fn() }

    await expect(
      processarUploadFotoOS({ data: { ordemdeServico_id: 'os-1', tempFilePath: '/tmp/a' } }, { storage: provider, fotoRepository }),
    ).rejects.toThrow('network')
    expect(fotoRepository.create).not.toHaveBeenCalled()
  })
})

describe('processarUploadDemo', () => {
  it('sobe em exemplo-fila/ e devolve a chave', async () => {
    const { storage, provider } = makeFakeStorage()

    const key = await processarUploadDemo({ data: { caminhoDoArquivo: './foto.webp' } }, { storage: provider })

    expect(key).toMatch(/^exemplo-fila\/[0-9a-f-]{36}\.webp$/)
    expect(storage.upload).toHaveBeenCalledWith('./foto.webp', key, 'image/webp')
    expect(storage.getSignedUrl).toHaveBeenCalledWith(key)
  })
})
