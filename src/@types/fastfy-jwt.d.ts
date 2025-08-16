import '@fastify/jwt'

declare module '@fastify/jwt' {
  export interface FastifyJWT {
    user: {
      role: 'user' | 'organization'
      sub: string
    }
  }
}
