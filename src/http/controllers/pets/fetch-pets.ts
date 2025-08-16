import { makeFetchPetsUseCase } from '@/use-cases/factories/make-fetch-pets-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function fetchPets(request: FastifyRequest, reply: FastifyReply) {
  const filtersQuerySchema = z.object({
    city: z.string(),
    petId: z.string().uuid().optional(),
    age: z.string().optional(),
    created_at: z.date().optional(),
    description: z.string().optional(),
    energy_level: z.string().optional(),
    enviroment: z.string().optional(),
    idepence_level: z.string().optional(),
    name: z.string().optional(),
    size: z.string().optional(),
  })

  const {
    city,
    age,
    created_at,
    description,
    energy_level,
    enviroment,
    idepence_level,
    name,
    petId,
    size,
  } = filtersQuerySchema.parse(request.query)

  const fetchPetsUseCase = makeFetchPetsUseCase()

  const { pets } = await fetchPetsUseCase.execute({
    city,
    age,
    created_at,
    description,
    energy_level,
    enviroment,
    idepence_level,
    name,
    petId,
    size,
  })

  return reply.status(200).send({
    pets
  })
}