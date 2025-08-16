import type { PhotosRepository } from '@/repositories/photo-repository.ts'
import type { PetRepository } from '@/repositories/pet-repository.ts'
import type { Photo } from '@prisma/client'
import { cloudinary } from '@/lib/cloudinary.ts'

interface CreatePhotoUseCaseRequest {
  file: Buffer
  fileName: string
  pet_id: string
}

interface CreatePhotoUseCaseResponse {
  photo: Photo
}

export class CreatePhotoUseCase {
  constructor(
    private petRepository: PetRepository,
    private photoRepository: PhotosRepository,
  ) {
    this.petRepository = petRepository
    this.photoRepository = photoRepository
  }

  async execute({
    file,
    fileName,
    pet_id,
  }: CreatePhotoUseCaseRequest): Promise<CreatePhotoUseCaseResponse> {
    const pet = await this.petRepository.findById(pet_id)

    if (!pet) {
      throw new Error()
    }

    const photoInfo: any = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream({
        resource_type: 'auto',
        public_id: `${new Date()}-${fileName.split('.')[0]}`
      }, (error, uploadResult) => {
        if (error) {
          return reject(error)
        }

        return resolve(uploadResult)
      }).end(file)
    }).catch((err) => {
      throw new Error(err)
    })


    const photo = await this.photoRepository.create({
      url: photoInfo?.url,
      pet_id: pet.id,
    })

    return {
      photo
    }
  }
}