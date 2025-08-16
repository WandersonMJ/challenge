import { type UsersRepository } from '@/repositories/users-repository.ts'
import { hash } from 'bcryptjs'
import type { User } from '@prisma/client'

interface RegisterUserUseCaseRequest {
  name: string
  email: string
  password: string
}

interface RegisterUserUseCaseResponse {
  user: User
}

export class RegisterUserUseCase {
  constructor(private userRepository: UsersRepository) {
    this.userRepository = userRepository
  }

  async execute({
    name,
    email,
    password
  }: RegisterUserUseCaseRequest): Promise<RegisterUserUseCaseResponse> {
    const password_hash = await hash(password, 6)

    const userWithSameEmail = await this.userRepository.findByEmail(email)

    if (userWithSameEmail) {
      throw new Error('Usuário já existente.')
    }

    const user = await this.userRepository.create({
      name,
      email,
      password_hash,
    })

    return {
      user
    }
  }
}