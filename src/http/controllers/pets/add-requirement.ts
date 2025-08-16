import { makeCreateRequirementUseCase } from '@/use-cases/factories/make-create-requirement-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function addRequirements(request: FastifyRequest, reply: FastifyReply) {
  const addRequirementsParamsSchema = z.object({
    petId: z.string().uuid(),
  })
  const addRequirementsBodySchema = z.object({
    description: z.string(),
  })

  const { petId } = addRequirementsParamsSchema.parse(request.params)
  const { description } = addRequirementsBodySchema.parse(request.body)
  
  const createRequirementUseCase = makeCreateRequirementUseCase()

  await createRequirementUseCase.execute({
    pet_id: petId,
    description
  })

  return reply.status(201).send()
}