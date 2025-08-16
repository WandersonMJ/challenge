import { v2 as cloudinary } from 'cloudinary';
import { env } from '@/env/index.ts'

cloudinary.config({ 
    cloud_name: env.API_CLOUDINARY_NAME, 
    api_key: env.API_CLOUDINARY_KEY, 
    api_secret: env.API_CLOUDINARY_SECRET,
})

export { cloudinary }