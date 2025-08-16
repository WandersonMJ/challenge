import type { FastifyInstance } from 'fastify'

import { verifyJWT } from '@/http/middlewares/verify-jwt.ts'
import { verifyUserRole } from '@/http/middlewares/verify-user-role.ts'

import { registerPets } from './register.ts'
import { uploadPhoto } from './upload-photo.ts'
import { fetchPets } from './fetch-pets.ts'
import { addRequirements } from './add-requirement.ts'

export async function petsRoutes(app: FastifyInstance) {
  app.addHook('onRequest', verifyJWT)

  app.get('/pets', fetchPets)

  app.post('/register-pet',
    { onRequest: [verifyUserRole('organization')] },
    registerPets)
  app.post('/:petId/photo',
    { onRequest: [verifyUserRole('organization')] },
    uploadPhoto)
  app.post('/:petId/requirement',
    { onRequest: [verifyUserRole('organization')] },
    addRequirements)
}
