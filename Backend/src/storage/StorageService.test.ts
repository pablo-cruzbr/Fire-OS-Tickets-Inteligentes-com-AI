import { describe, it, expect, vi, afterEach } from 'vitest'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import {
  S3StorageService,
  assinaturaKey,
  contentTypeFromFileName,
  createS3StorageFromEnv,
  decodeImageDataUrl,
  fotoKey,
  getStorage,
  isImageDataUrl,
  setDefaultStorage,
} from './StorageService'

function makeFakeClient() {
  return { send: vi.fn().mockResolvedValue({}) }
}

describe('S3StorageService', () => {
  it('upload de Buffer manda um PutObjectCommand com bucket, key, body e content-type', async () => {
    const client = makeFakeClient()
    const storage = new S3StorageService(client, 'meu-bucket')
    const body = Buffer.from('conteudo')

    const result = await storage.upload(body, 'ordens/os-1/fotos/a.jpg', 'image/jpeg')

    expect(result).toEqual({ key: 'ordens/os-1/fotos/a.jpg' })
    const command = client.send.mock.calls[0][0]
    expect(command).toBeInstanceOf(PutObjectCommand)
    expect(command.input).toEqual({
      Bucket: 'meu-bucket',
      Key: 'ordens/os-1/fotos/a.jpg',
      Body: body,
      ContentType: 'image/jpeg',
    })
  })

  it('upload de caminho de arquivo lê o arquivo do disco antes de enviar', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'storage-test-'))
    const filePath = join(dir, 'foto.jpg')
    writeFileSync(filePath, 'bytes-da-foto')
    try {
      const client = makeFakeClient()
      const storage = new S3StorageService(client, 'meu-bucket')

      await storage.upload(filePath, 'k.jpg', 'image/jpeg')

      const command = client.send.mock.calls[0][0]
      expect(Buffer.isBuffer(command.input.Body)).toBe(true)
      expect(command.input.Body.toString()).toBe('bytes-da-foto')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('delete manda um DeleteObjectCommand', async () => {
    const client = makeFakeClient()
    const storage = new S3StorageService(client, 'meu-bucket')

    await storage.delete('ordens/os-1/fotos/a.jpg')

    const command = client.send.mock.calls[0][0]
    expect(command).toBeInstanceOf(DeleteObjectCommand)
    expect(command.input).toEqual({ Bucket: 'meu-bucket', Key: 'ordens/os-1/fotos/a.jpg' })
  })

  it('getSignedUrl usa um GetObjectCommand com o TTL padrão de 1h', async () => {
    const presigner = vi.fn().mockResolvedValue('https://assinada')
    const client = makeFakeClient()
    const storage = new S3StorageService(client, 'meu-bucket', presigner)

    const url = await storage.getSignedUrl('k.jpg')

    expect(url).toBe('https://assinada')
    const [clientArg, command, expiresIn] = presigner.mock.calls[0]
    expect(clientArg).toBe(client)
    expect(command).toBeInstanceOf(GetObjectCommand)
    expect(command.input).toEqual({ Bucket: 'meu-bucket', Key: 'k.jpg' })
    expect(expiresIn).toBe(3600)
    expect(client.send).not.toHaveBeenCalled()
  })

  it('getSignedUrl com o presigner real gera a URL offline (sem chamar a AWS)', async () => {
    const client = new S3Client({
      region: 'sa-east-1',
      credentials: { accessKeyId: 'AKIAFAKEFAKEFAKE', secretAccessKey: 'fake-secret' },
    })
    const storage = new S3StorageService(client, 'meu-bucket')

    const url = new URL(await storage.getSignedUrl('ordens/os-1/fotos/a.jpg', 300))

    expect(url.hostname).toContain('meu-bucket')
    expect(url.pathname).toBe('/ordens/os-1/fotos/a.jpg')
    expect(url.searchParams.get('X-Amz-Expires')).toBe('300')
    expect(url.searchParams.get('X-Amz-Signature')).toBeTruthy()
  })

  it('markerFor devolve s3://bucket/key', () => {
    const storage = new S3StorageService(makeFakeClient(), 'meu-bucket')
    expect(storage.markerFor('a/b.png')).toBe('s3://meu-bucket/a/b.png')
  })
})

describe('createS3StorageFromEnv / getStorage', () => {
  afterEach(() => setDefaultStorage(undefined))

  it('falha com mensagem clara quando S3_BUCKET não está configurado', () => {
    expect(() => createS3StorageFromEnv({})).toThrow('S3_BUCKET')
  })

  it('cria a instância com o bucket do env (região padrão sa-east-1)', async () => {
    const storage = createS3StorageFromEnv({ S3_BUCKET: 'bucket-env' })
    expect(storage.bucket).toBe('bucket-env')
    expect(await (storage as any).client.config.region()).toBe('sa-east-1')
  })

  it('getStorage devolve a instância injetada por setDefaultStorage', () => {
    const fake = { upload: vi.fn(), delete: vi.fn(), getSignedUrl: vi.fn(), markerFor: vi.fn() }
    setDefaultStorage(fake)
    expect(getStorage()).toBe(fake)
  })
})

describe('decodeImageDataUrl', () => {
  it('decodifica data URL png em Buffer + content-type', () => {
    const original = Buffer.from([0x89, 0x50, 0x4e, 0x47])
    const decoded = decodeImageDataUrl(`data:image/png;base64,${original.toString('base64')}`)
    expect(decoded.contentType).toBe('image/png')
    expect(decoded.buffer.equals(original)).toBe(true)
  })

  it('aceita jpeg e quebras de linha no base64', () => {
    const decoded = decodeImageDataUrl('data:image/jpeg;base64,aGVs\nbG8=')
    expect(decoded.contentType).toBe('image/jpeg')
    expect(decoded.buffer.toString()).toBe('hello')
  })

  it('rejeita string que não é data URL de imagem', () => {
    expect(() => decodeImageDataUrl('https://res.cloudinary.com/x.jpg')).toThrow('data URL')
    expect(() => decodeImageDataUrl('data:text/plain;base64,aGVsbG8=')).toThrow('data URL')
  })

  it('isImageDataUrl reconhece só data:image/...;base64', () => {
    expect(isImageDataUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(true)
    expect(isImageDataUrl('https://x/y.png')).toBe(false)
    expect(isImageDataUrl(undefined)).toBe(false)
  })
})

describe('chaves e content-type', () => {
  it('fotoKey e assinaturaKey seguem o layout ordens/<id>/<tipo>/<uuid>.<ext>', () => {
    expect(fotoKey('os-1', 'image/jpeg')).toMatch(/^ordens\/os-1\/fotos\/[0-9a-f-]{36}\.jpg$/)
    expect(fotoKey('os-1', 'image/png')).toMatch(/\.png$/)
    expect(assinaturaKey('os-1', 'image/png')).toMatch(/^ordens\/os-1\/assinaturas\/[0-9a-f-]{36}\.png$/)
    expect(assinaturaKey('os-1', 'application/x-desconhecido')).toMatch(/\.png$/)
  })

  it('contentTypeFromFileName adivinha pelo nome e cai em image/jpeg', () => {
    expect(contentTypeFromFileName('foto.PNG')).toBe('image/png')
    expect(contentTypeFromFileName('foto.webp')).toBe('image/webp')
    expect(contentTypeFromFileName('tmp-123')).toBe('image/jpeg')
    expect(contentTypeFromFileName(undefined)).toBe('image/jpeg')
  })
})
