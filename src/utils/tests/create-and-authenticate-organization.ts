import { prisma } from '@/lib/prisma.ts'
import { hash } from 'bcryptjs'
import type { FastifyInstance } from 'fastify'
import request from 'supertest'

export async function createAndAuthenticateOrganization(
  app: FastifyInstance,
) {
  await prisma.org.create({
    data: {
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password_hash: await hash('123456', 6),
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    },
  })

  const authResponse = await request(app.server).post('/authenticate').send({
    email: 'wanderson.exemplo@gmail.com',
    password: '123456',
  })

  const { token } = authResponse.body

  return {
    token,
  }
}
