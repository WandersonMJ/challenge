import { compare } from 'bcryptjs'
import type { UsersRepository } from '@/repositories/users-repository.ts'
import type { Org, User } from '@prisma/client'
import type { OrgsRepository } from '@/repositories/org-repository.ts'

interface AuthenticateUseCaseRequest {
  email: string
  password: string
}

interface AuthenticateUseCaseResponse {
  userOrOrg: User | Org
}

export class AuthenticateUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private orgsRepository: OrgsRepository
  ) {
    this.usersRepository = usersRepository
    this.orgsRepository = orgsRepository
  }

  async execute({
    email,
    password,
  }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse> {
    let userOrOrg
    
    userOrOrg = await this.usersRepository.findByEmail(email)

    if (!userOrOrg) {
      userOrOrg = await this.orgsRepository.findByEmail(email)
    }
    
    if (!userOrOrg) {
      throw new Error('')
    }

    const doesPasswordMatches = await compare(password, userOrOrg.password_hash)

    if (!doesPasswordMatches) {
      throw new Error('')
    }

    return { userOrOrg }
  }
}
