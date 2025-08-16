import type { FastifyInstance } from 'fastify'
import { authenticate } from './authenticate.ts'

export async function authRoutes(app: FastifyInstance) {
  app.post('/authenticate', authenticate)
}
