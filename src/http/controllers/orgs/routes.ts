import type { FastifyInstance } from 'fastify'
import { registerOrgs } from './register.ts'
import { fetchOrgs } from './fetch-org.ts'
import { verifyJWT } from '@/http/middlewares/verify-jwt.ts'

export async function orgsRoutes(app: FastifyInstance) {
  app.get('/:orgId/orgs', { onRequest: [verifyJWT] }, fetchOrgs)
  app.post('/register-orgs', registerOrgs)
}
