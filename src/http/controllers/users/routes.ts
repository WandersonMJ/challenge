import type { FastifyInstance } from 'fastify'

import { register } from './register.ts'

export async function userRoutes(app: FastifyInstance) {
  app.post('/register-user', register)
}
