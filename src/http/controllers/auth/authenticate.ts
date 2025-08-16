import { type Org } from '@prisma/client'
import { makeAuthenticateUseCase } from '@/use-cases/factories/make-authenticate-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  const authenticateBodySchema = z.object({
    email: z.email(),
    password: z.string()
  })

  const {
    email,
    password,
  } = authenticateBodySchema.parse(request.body)

  try {
    const authenticateUseCase = makeAuthenticateUseCase()

    const { userOrOrg } = await authenticateUseCase.execute({
      email,
      password
    })

    function isOrg(obj: any): obj is Org {
      return obj && typeof obj === 'object' && 'responsible_name' in obj
    }

    const role = isOrg(userOrOrg) ? 'organization' : 'user'

    const token = await reply.jwtSign(
      {
        role
      },
      {
        sign: {
          sub: userOrOrg.id
        }
      }
    )

    
    const refreshToken = await reply.jwtSign(
      {
        role
      },
      {
        sign: {
          sub: userOrOrg.id,
          expiresIn: '7d'
        }
      }
    )
    
    return reply
      .setCookie('refresh', refreshToken, {
        path: '/',
        secure: true,
        sameSite: true,
        httpOnly: true,
      })
      .status(200)
      .send({
        token,
      })
  } catch (err) {
    throw err
  }
}