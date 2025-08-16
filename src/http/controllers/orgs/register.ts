import { makeRegisterOrgUseCase } from '@/use-cases/factories/make-register-org-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function registerOrgs(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    address: z.string(),
    CEP: z.string(),
    city: z.string(),
    responsible_name: z.string(),
    state: z.string(),
    whatsapp: z.string()
  })

  const {
    name,
    email,
    password,
    CEP,
    address,
    city,
    responsible_name,
    state,
    whatsapp
  } = registerBodySchema.parse(request.body)

  try {
    const registerOrgUseCase = makeRegisterOrgUseCase()

    await registerOrgUseCase.execute({
      name,
      email,
      password,
      address,
      CEP,
      city,
      responsible_name,
      state,
      whatsapp
    })
  } catch (err) {
    throw err
  }

  return reply.status(201).send()
}