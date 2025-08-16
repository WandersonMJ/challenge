import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number(),
  NODE_ENV: z.enum(['dev', 'test', 'prod']).default('dev'),

  JWT_SECRET: z.string(),
  
  API_CLOUDINARY_NAME: z.string(),
  API_CLOUDINARY_KEY: z.string(),
  API_CLOUDINARY_SECRET: z.string(),
  API_ENVIROMENT_VARIABLE: z.string(),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  const errorMsg = 'Invalid environment varibles.'
  console.error(errorMsg, _env.error.format())

  throw new Error(errorMsg)
}

export const env = _env.data