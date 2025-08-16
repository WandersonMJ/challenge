import fastify from 'fastify'
import fastifyCookie from '@fastify/cookie'
import fastifyJwt from '@fastify/jwt'
import fastifyMultipart from '@fastify/multipart'
import { env } from './env/index.ts'
import { userRoutes } from './http/controllers/users/routes.ts'
import { petsRoutes } from './http/controllers/pets/routes.ts'
import { orgsRoutes } from './http/controllers/orgs/routes.ts'
import { authRoutes } from './http/controllers/auth/routes.ts'

const app = fastify()

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
  cookie: {
    cookieName: 'refresh',
    signed: false,
  },
  sign: {
    expiresIn: '10m'
  }
})

app.register(fastifyCookie)

app.register(fastifyMultipart, {
  limits: {
    fieldNameSize: 100,
    fieldSize: 100,
    fields: 10,
    fileSize: 1000000,
    files: 15,
    headerPairs: 2000,
    parts: 1000
  }
})

app.register(userRoutes)
app.register(orgsRoutes)
app.register(authRoutes)
app.register(petsRoutes)

export { app }