import request from 'supertest'
import { app } from '@/app.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('Register User (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to register a user', async () => {
    const response = await request(app.server)
      .post(`/register-user`)
      .send({
        name: 'wanderson',
        email: 'wanderson.exemplo@gmail.com',
        password: '123456',
      })

    expect(response.statusCode).toEqual(201)
  })
})
