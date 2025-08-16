import request from 'supertest'
import { app } from '@/app.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { prisma } from '@/lib/prisma.ts'
import { hash } from 'bcryptjs'
import { createAndAuthenticateOrganization } from '@/utils/tests/create-and-authenticate-organization.ts'

describe('Add Requirement (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to add a requirement to a pet', async () => {
    const { token } = await createAndAuthenticateOrganization(app)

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

    const petRegistered = await prisma.pet.create({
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


    const response = await request(app.server)
      .post(`/${petRegistered.id}/requirement`)
      .send({
        description: 'Precisa de bastante espaço'
      })
      .set('Authorization', `Bearer ${token}`)

    expect(response.statusCode).toEqual(201)
  })
})
