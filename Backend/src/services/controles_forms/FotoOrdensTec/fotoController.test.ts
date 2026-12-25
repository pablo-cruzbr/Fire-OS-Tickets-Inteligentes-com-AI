import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('../../../queue/uploadQueue', () => ({
  uploadQueue: { add: vi.fn() },
}))

vi.mock('../../../prisma', () => ({
  default: {
    fotoOrdemServico: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
  },
}))

vi.mock('cloudinary', () => ({
  v2: {
    config: vi.fn(),
    uploader: { destroy: vi.fn().mockResolvedValue({ result: 'ok' }) },
  },
}))

import { v2 as cloudinary } from 'cloudinary'
import prismaClient from '../../../prisma'
import { uploadQueue } from '../../../queue/uploadQueue'
import { setDefaultStorage } from '../../../storage/StorageService'
import { fotoController } from './fotoController'

function makeFakeStorage() {
  return {
    upload: vi.fn(),
    delete: vi.fn().mockResolvedValue(undefined),
    getSignedUrl: vi.fn(async (key: string) => `https://bucket.s3.sa-east-1.amazonaws.com/${key}?X-Amz-Signature=abc`),
    markerFor: vi.fn((key: string) => `s3://bucket/${key}`),
  }
}

const URL_LEGADA = 'https://res.cloudinary.com/demo/image/upload/v1/ordens_servico/legado123.jpg'

function makeRes() {
  const res: any = {}
  res.status = vi.fn(() => res)
  res.json = vi.fn(() => res)
  return res
}

function makeReq(body: unknown, files: unknown) {
  return { body, files, headers: { 'content-type': 'multipart/form-data' } } as any
}

describe('fotoController.handle', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('enfileira um job por foto e responde 202 sem subir nada pro storage aqui', async () => {
    const controller = new fotoController()
    const files = {
      file: [
        { name: 'foto1.jpg', mimetype: 'image/jpeg', tempFilePath: '/tmp/foto1.jpg' },
        { name: 'foto2.png', mimetype: 'image/png', tempFilePath: '/tmp/foto2.png' },
      ],
    }
    const res = makeRes()

    await controller.handle(makeReq({ ordemdeServico_id: 'os-uuid-123' }, files), res)

    expect(uploadQueue.add).toHaveBeenCalledTimes(2)
    expect(uploadQueue.add).toHaveBeenNthCalledWith(1, 'upload-foto-os', {
      ordemdeServico_id: 'os-uuid-123',
      tempFilePath: '/tmp/foto1.jpg',
      mimetype: 'image/jpeg',
      fileName: 'foto1.jpg',
    })
    expect(res.status).toHaveBeenCalledWith(202)
    expect(res.json).toHaveBeenCalledWith({ message: '2 foto(s) recebida(s), processando em segundo plano.' })
  })

  it('enfileira 1 job quando só uma foto é enviada (express-fileupload não manda array)', async () => {
    const controller = new fotoController()
    const files = { file: { name: 'foto1.jpg', tempFilePath: '/tmp/foto1.jpg' } }
    const res = makeRes()

    await controller.handle(makeReq({ ordemdeServico_id: 'os-uuid-123' }, files), res)

    expect(uploadQueue.add).toHaveBeenCalledOnce()
  })

  it('retorna 400 sem enfileirar nada quando nenhum arquivo é enviado', async () => {
    const controller = new fotoController()
    const res = makeRes()

    await controller.handle(makeReq({ ordemdeServico_id: 'os-uuid-123' }, {}), res)

    expect(uploadQueue.add).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(400)
  })

  it('retorna 400 sem enfileirar nada quando ordemdeServico_id não é informado', async () => {
    const controller = new fotoController()
    const files = { file: { name: 'foto1.jpg', tempFilePath: '/tmp/foto1.jpg' } }
    const res = makeRes()

    await controller.handle(makeReq({}, files), res)

    expect(uploadQueue.add).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(400)
  })
})

describe('fotoController.listByOrdem', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setDefaultStorage(undefined)
  })

  it('devolve URL pré-assinada no campo url para fotos do S3 e a URL do Cloudinary intacta para as legadas', async () => {
    const storage = makeFakeStorage()
    setDefaultStorage(storage)
    vi.mocked(prismaClient.fotoOrdemServico.findMany).mockResolvedValue([
      { id: 'f1', url: 's3://bucket/ordens/os-1/fotos/a.jpg', storageKey: 'ordens/os-1/fotos/a.jpg', ordemdeServico_id: 'os-1', created_at: new Date() },
      { id: 'f2', url: URL_LEGADA, storageKey: null, ordemdeServico_id: 'os-1', created_at: new Date() },
    ] as any)
    const res = makeRes()

    await new fotoController().listByOrdem({ params: { id: 'os-1' } } as any, res)

    const fotos = res.json.mock.calls[0][0]
    expect(fotos[0].url).toBe('https://bucket.s3.sa-east-1.amazonaws.com/ordens/os-1/fotos/a.jpg?X-Amz-Signature=abc')
    expect(fotos[1].url).toBe(URL_LEGADA)
    expect(storage.getSignedUrl).toHaveBeenCalledOnce()
  })

  it('só com fotos legadas funciona mesmo sem S3 configurado', async () => {
    const bucketAnterior = process.env.S3_BUCKET
    delete process.env.S3_BUCKET
    try {
      vi.mocked(prismaClient.fotoOrdemServico.findMany).mockResolvedValue([
        { id: 'f2', url: URL_LEGADA, storageKey: null },
      ] as any)
      const res = makeRes()

      await new fotoController().listByOrdem({ params: { id: 'os-1' } } as any, res)

      expect(res.status).not.toHaveBeenCalled()
      expect(res.json.mock.calls[0][0][0].url).toBe(URL_LEGADA)
    } finally {
      if (bucketAnterior !== undefined) process.env.S3_BUCKET = bucketAnterior
    }
  })
})

describe('fotoController.delete', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setDefaultStorage(undefined)
  })

  it('foto do S3 → DeleteObject e remove o registro, sem chamar o Cloudinary', async () => {
    const storage = makeFakeStorage()
    setDefaultStorage(storage)
    vi.mocked(prismaClient.fotoOrdemServico.findUnique).mockResolvedValue({
      id: 'f1', url: 's3://bucket/ordens/os-1/fotos/a.jpg', storageKey: 'ordens/os-1/fotos/a.jpg',
    } as any)
    const res = makeRes()

    await new fotoController().delete({ params: { id: 'f1' } } as any, res)

    expect(storage.delete).toHaveBeenCalledWith('ordens/os-1/fotos/a.jpg')
    expect(cloudinary.uploader.destroy).not.toHaveBeenCalled()
    expect(prismaClient.fotoOrdemServico.delete).toHaveBeenCalledWith({ where: { id: 'f1' } })
    expect(res.json).toHaveBeenCalledWith({ message: 'Foto deletada com sucesso.' })
  })

  it('foto legada → cloudinary.uploader.destroy com o public_id de antes', async () => {
    const storage = makeFakeStorage()
    setDefaultStorage(storage)
    vi.mocked(prismaClient.fotoOrdemServico.findUnique).mockResolvedValue({
      id: 'f2', url: URL_LEGADA, storageKey: null,
    } as any)
    const res = makeRes()

    await new fotoController().delete({ params: { id: 'f2' } } as any, res)

    expect(cloudinary.uploader.destroy).toHaveBeenCalledWith('ordens_servico/legado123')
    expect(storage.delete).not.toHaveBeenCalled()
    expect(prismaClient.fotoOrdemServico.delete).toHaveBeenCalledWith({ where: { id: 'f2' } })
  })

  it('não apaga o registro se o delete no storage falhar', async () => {
    const storage = makeFakeStorage()
    storage.delete.mockRejectedValue(new Error('AccessDenied'))
    setDefaultStorage(storage)
    vi.mocked(prismaClient.fotoOrdemServico.findUnique).mockResolvedValue({
      id: 'f1', url: 's3://bucket/k.jpg', storageKey: 'k.jpg',
    } as any)
    const res = makeRes()

    await new fotoController().delete({ params: { id: 'f1' } } as any, res)

    expect(prismaClient.fotoOrdemServico.delete).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(400)
  })

  it('404 quando a foto não existe', async () => {
    vi.mocked(prismaClient.fotoOrdemServico.findUnique).mockResolvedValue(null)
    const res = makeRes()

    await new fotoController().delete({ params: { id: 'x' } } as any, res)

    expect(res.status).toHaveBeenCalledWith(404)
  })
})
