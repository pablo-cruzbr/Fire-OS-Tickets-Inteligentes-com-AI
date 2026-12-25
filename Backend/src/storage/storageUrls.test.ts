import { describe, it, expect, vi } from 'vitest'

vi.mock('cloudinary', () => ({
  v2: {
    config: vi.fn(),
    uploader: { destroy: vi.fn().mockResolvedValue({ result: 'ok' }) },
  },
}))

import { v2 as cloudinary } from 'cloudinary'
import {
  deleteFotoFile,
  resolveFileUrl,
  withSignedAssinaturaUrls,
  withSignedAssinaturaUrlsList,
  withSignedFotoUrls,
} from './storageUrls'
import type { StorageService } from './StorageService'

function makeFakeStorage() {
  const storage = {
    upload: vi.fn(),
    delete: vi.fn().mockResolvedValue(undefined),
    getSignedUrl: vi.fn(async (key: string) => `https://s3.signed/${key}?sig=1`),
    markerFor: vi.fn((key: string) => `s3://bucket/${key}`),
  } satisfies StorageService
  return { storage, provider: vi.fn(() => storage) }
}

const LEGADO = 'https://res.cloudinary.com/demo/image/upload/v1/ordens_servico/abc123.jpg'

describe('resolveFileUrl', () => {
  it('com chave → URL pré-assinada', async () => {
    const { provider } = makeFakeStorage()
    expect(await resolveFileUrl('s3://bucket/k.jpg', 'k.jpg', provider)).toBe('https://s3.signed/k.jpg?sig=1')
  })

  it('sem chave → URL legada intacta e nem cria o storage', async () => {
    const { provider } = makeFakeStorage()
    expect(await resolveFileUrl(LEGADO, null, provider)).toBe(LEGADO)
    expect(await resolveFileUrl(null, undefined, provider)).toBeNull()
    expect(provider).not.toHaveBeenCalled()
  })
})

describe('withSignedFotoUrls', () => {
  it('troca só a url das fotos com storageKey, mantendo as legadas', async () => {
    const { provider } = makeFakeStorage()
    const fotos = [
      { id: '1', url: 's3://bucket/ordens/os/fotos/a.jpg', storageKey: 'ordens/os/fotos/a.jpg' },
      { id: '2', url: LEGADO, storageKey: null },
    ]

    const result = await withSignedFotoUrls(fotos, provider)

    expect(result[0].url).toBe('https://s3.signed/ordens/os/fotos/a.jpg?sig=1')
    expect(result[1].url).toBe(LEGADO)
    expect(result[1]).toBe(fotos[1])
  })

  it('lista só com legado não precisa de credenciais AWS', async () => {
    const provider = vi.fn(() => {
      throw new Error('S3_BUCKET não configurado')
    })
    const result = await withSignedFotoUrls([{ url: LEGADO, storageKey: null }], provider)
    expect(result[0].url).toBe(LEGADO)
  })
})

describe('withSignedAssinaturaUrls', () => {
  it('troca bannerassinatura e assinaturaDigital quando há chave', async () => {
    const { provider } = makeFakeStorage()
    const ordem = {
      id: 'os',
      bannerassinatura: 's3://bucket/b.png',
      bannerassinaturaKey: 'b.png',
      assinaturaDigital: 's3://bucket/d.png',
      assinaturaDigitalKey: 'd.png',
    }

    const result = await withSignedAssinaturaUrls(ordem, provider)

    expect(result.bannerassinatura).toBe('https://s3.signed/b.png?sig=1')
    expect(result.assinaturaDigital).toBe('https://s3.signed/d.png?sig=1')
    expect(ordem.bannerassinatura).toBe('s3://bucket/b.png')
  })

  it('mantém legado e campos ausentes intactos', async () => {
    const { provider } = makeFakeStorage()
    const ordem = { id: 'os', bannerassinatura: LEGADO, bannerassinaturaKey: null, assinaturaDigital: 's3://bucket/d.png', assinaturaDigitalKey: 'd.png' }

    const result = await withSignedAssinaturaUrls(ordem, provider)

    expect(result.bannerassinatura).toBe(LEGADO)
    expect(result.assinaturaDigital).toBe('https://s3.signed/d.png?sig=1')
  })

  it('objeto sem nenhuma chave volta o mesmo objeto (inclusive null)', async () => {
    const { provider } = makeFakeStorage()
    const ordem = { id: 'os', bannerassinatura: LEGADO }
    expect(await withSignedAssinaturaUrls(ordem, provider)).toBe(ordem)
    expect(await withSignedAssinaturaUrls(null, provider)).toBeNull()
    expect(provider).not.toHaveBeenCalled()
  })

  it('versão em lista resolve cada ordem', async () => {
    const { provider } = makeFakeStorage()
    const result = await withSignedAssinaturaUrlsList(
      [{ bannerassinatura: LEGADO }, { bannerassinatura: 's3://bucket/x.png', bannerassinaturaKey: 'x.png' }],
      provider,
    )
    expect(result.map((o) => o.bannerassinatura)).toEqual([LEGADO, 'https://s3.signed/x.png?sig=1'])
  })
})

describe('deleteFotoFile', () => {
  it('foto nova (storageKey) → DeleteObject no S3, sem tocar no Cloudinary', async () => {
    const { storage, provider } = makeFakeStorage()
    const destroyLegacy = vi.fn()

    await deleteFotoFile({ url: 's3://bucket/k.jpg', storageKey: 'k.jpg' }, { storage: provider, destroyLegacy })

    expect(storage.delete).toHaveBeenCalledWith('k.jpg')
    expect(destroyLegacy).not.toHaveBeenCalled()
  })

  it('foto legada → destroy no Cloudinary com o public_id derivado da URL', async () => {
    const { provider } = makeFakeStorage()
    const destroyLegacy = vi.fn()

    await deleteFotoFile({ url: LEGADO, storageKey: null }, { storage: provider, destroyLegacy })

    expect(destroyLegacy).toHaveBeenCalledWith('ordens_servico/abc123')
    expect(provider).not.toHaveBeenCalled()
  })

  it('padrão do legado usa cloudinary.uploader.destroy de verdade', async () => {
    await deleteFotoFile({ url: LEGADO })
    expect(cloudinary.uploader.destroy).toHaveBeenCalledWith('ordens_servico/abc123')
  })
})
