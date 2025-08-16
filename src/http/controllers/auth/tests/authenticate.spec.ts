import request from 'supertest'
import { app } from '@/app.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { prisma } from '@/lib/prisma.ts'
import { hash } from 'bcryptjs'

describe('Authenticate (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to authenticate as a user', async () => {
    await prisma.user.create({
      data: {
        name: 'wanderson',
        email: 'wanderson.exemplo@gmail.com',
        password_hash: await hash('123456', 6),
      },
    })

    const response = await request(app.server).post('/authenticate').send({
      email: 'wanderson.exemplo@gmail.com',
      password: '123456',
    })


    expect(response.statusCode).toEqual(200)
  })

  it('should be able to authenticate as a organization', async () => {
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

    const response = await request(app.server).post('/authenticate').send({
      email: 'wanderson.exemplo@gmail.com',
      password: '123456',
    })

    expect(response.statusCode).toEqual(200)
  })
})
