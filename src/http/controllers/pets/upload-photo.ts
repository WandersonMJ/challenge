import { makeCreatePhotoUseCase } from '@/use-cases/factories/make-create-photo-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function uploadPhoto(request: FastifyRequest, reply: FastifyReply) {
  const uploadPhotoParamsSchema = z.object({
    petId: z.string().uuid(),
  })

  const { petId } = uploadPhotoParamsSchema.parse(request.params)

  const parts = request.files()

  let filesStatus = { sended: 0, errors: 0 }
  let errorMsg: any = {} 

  for await (const part of parts) {
    const chunks = []
    for await (const chunk of part.file) {
      chunks.push(chunk)
    }

    const buffer = Buffer.concat(chunks)
    const fileName = part.filename

    const createPhotoUseCase = makeCreatePhotoUseCase()

    try {
      await createPhotoUseCase.execute({
        file: buffer,
        fileName,
        pet_id: petId
      })

      filesStatus.sended += 1
    } catch (err) {
      filesStatus.errors += 1
      errorMsg[part.filename || filesStatus.errors] = err
    }
  }

  return reply.status(201).send({
    filesStatus,
    errorMsg
  })
}