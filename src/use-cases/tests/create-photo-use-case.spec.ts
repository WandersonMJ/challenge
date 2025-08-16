import { InMemoryPetRepository } from '@/repositories/in-memory/in-memory-pets-repository.ts'
import { InMemoryPhotosRepository } from '@/repositories/in-memory/in-memory-photos-repository.ts'
import { expect, describe, it, beforeEach, vi } from 'vitest'
import { CreatePhotoUseCase } from '../create-photo-use-case.ts'

// Mock do Cloudinary
vi.mock('@/lib/cloudinary.ts', () => ({
  cloudinary: {
    uploader: {
      upload_stream: vi.fn((options, callback) => {
        // Simula um upload bem-sucedido
        const mockUploadResult = {
          url: 'https://res.cloudinary.com/mock/image/upload/mock-photo.jpg',
          public_id: 'mock-public-id',
          secure_url: 'https://res.cloudinary.com/mock/image/upload/mock-photo.jpg'
        }
        
        // Simula o comportamento assíncrono
        setTimeout(() => callback(null, mockUploadResult), 0)
        
        // Retorna um objeto com método end
        return {
          end: vi.fn((buffer) => {
            // Simula o fim do stream
          })
        }
      })
    }
  }
}))

let petsRepository: InMemoryPetRepository
let photosRepository: InMemoryPhotosRepository
let sut: CreatePhotoUseCase

describe('Create Photo Use Case', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetRepository()
    photosRepository = new InMemoryPhotosRepository()
    sut = new CreatePhotoUseCase(petsRepository, photosRepository)
  })

  it('should be able to create a photo', async () => {
    // Arrange: Criar um pet primeiro
    const pet = await petsRepository.create({ 
      name: 'dante',
      age: '10',
      energy_level: '10',
      enviroment: '10',
      idepence_level: '123',
      org_id: '123',
      size: '123',
      description: '123'
    })

    // Criar um buffer simulado (arquivo)
    const mockFileBuffer = Buffer.from('fake image content')
    const fileName = 'pet-photo.jpg'

    // Act: Executar o caso de uso
    const { photo } = await sut.execute({
      file: mockFileBuffer,
      fileName: fileName,
      pet_id: pet.id
    })

    // Assert: Verificar se a foto foi criada corretamente
    expect(photo.id).toEqual(expect.any(String))
    expect(photo.url).toBe('https://res.cloudinary.com/mock/image/upload/mock-photo.jpg')
    expect(photo.pet_id).toBe(pet.id)
  })

  it('should not be able to create a photo for non-existing pet', async () => {
    // Arrange
    const mockFileBuffer = Buffer.from('fake image content')
    const fileName = 'pet-photo.jpg'
    const nonExistingPetId = 'non-existing-pet-id'

    // Act & Assert: Deve lançar erro
    await expect(
      sut.execute({
        file: mockFileBuffer,
        fileName: fileName,
        pet_id: nonExistingPetId
      })
    ).rejects.toThrow()
  })
})