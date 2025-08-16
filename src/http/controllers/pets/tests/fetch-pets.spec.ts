import request from 'supertest'
import { app } from '@/app.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUser } from '@/utils/tests/create-and-authenticate-user.ts'
import { prisma } from '@/lib/prisma.ts'
import { hash } from 'bcryptjs'

describe('Fetch Pets (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to fetch pets', async () => {
    const { token } = await createAndAuthenticateUser(app)

    const orgRegistered = await prisma.org.create({
      data: {
        name: 'wanderson',
        email: 'wanderson.exemplo@gmail.com',
        password_hash: await hash('12345', 6),
        address: 'Rua 123',
        CEP: '123-12203',
        city: 'Itapetininga',
        responsible_name: 'Wanderson',
        state: 'SP',
        whatsapp: '1299999999'
      }
    })

    await prisma.pet.create({
      data: {
        name: 'dante 1',
        age: '10',
        energy_level: '10',
        enviroment: '10',
        idepence_level: '123',
        org_id: orgRegistered.id,
        size: '123',
        description: '123'
      }
    })

    await prisma.pet.create({
      data: {
        name: 'dante 2',
        age: '10',
        energy_level: '10',
        enviroment: '10',
        idepence_level: '123',
        org_id: orgRegistered.id,
        size: '123',
        description: '123'
      }
    })

    const response = await request(app.server)
      .get(`/pets?city=Itapetininga`)
      .set('Authorization', `Bearer ${token}`)

    expect(response.statusCode).toEqual(200)
    expect(response.body.pets).toHaveLength(2)
  })
})
