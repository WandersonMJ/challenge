import request from 'supertest'
import { app } from '@/app.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('Register Org (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to register a organization', async () => {
    const response = await request(app.server)
      .post(`/register-orgs`)
      .send({
        name: 'wanderson',
        email: 'wanderson.exemplo@gmail.com',
        password: '12345',
        address: 'Rua 123',
        CEP: '123-12203',
        city: 'Itapetininga',
        responsible_name: 'Wanderson',
        state: 'SP',
        whatsapp: '1299999999'
      })

    expect(response.statusCode).toEqual(201)
  })
})
