import { makeRegisterPetUseCase } from '@/use-cases/factories/make-register-pet-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function registerPets(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    name: z.string(),
    age: z.string(),
    energy_level: z.string(),
    enviroment: z.string(),
    idepence_level: z.string(),
    size: z.string(),
    description: z.string(),
  })

  const {
    name,
    age,
    energy_level,
    enviroment,
    idepence_level,
    size,
    description,
  } = registerBodySchema.parse(request.body)

  try {
    const registerPetUseCase = makeRegisterPetUseCase()

    await registerPetUseCase.execute({
      name,
      age,
      energy_level,
      enviroment,
      idepence_level,
      org_id: request.user.sub,
      size,
      description,
    })
  } catch (err) {
    throw err
  }

  return reply.status(201).send()
}