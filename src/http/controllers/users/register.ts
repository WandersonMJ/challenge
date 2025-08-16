import { makeRegisterUserUseCase } from '@/use-cases/factories/make-register-user-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function register(request: FastifyRequest, reply: FastifyReply) {
    const registerBodySchema = z.object({
      name: z.string(),
      email: z.email(),
      password: z.string()
    })

    const {
      name,
      email,
      password,
    } = registerBodySchema.parse(request.body)

    try {
      const registerUseCase = makeRegisterUserUseCase()

      await registerUseCase.execute({
        name,
        email,
        password
      })
    } catch (err) {
      throw err
    }

    return reply.status(201).send()
}