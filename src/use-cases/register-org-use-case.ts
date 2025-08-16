import { type OrgsRepository } from '@/repositories/org-repository.ts'
import { hash } from 'bcryptjs'
import type { Org } from '@prisma/client'

interface RegisterOrgUseCaseRequest {
  name: string
  email: string
  password: string
  responsible_name: string
  whatsapp: string
  address: string
  CEP: string
  city: string
  state: string
}

interface RegisterOrgUseCaseResponse {
  org: Org
}

export class RegisterOrgUseCase {
  constructor(private orgRepository: OrgsRepository) {
    this.orgRepository = orgRepository
  }

  async execute({
    name,
    email,
    password,
    CEP,
    address,
    city,
    responsible_name,
    state,
    whatsapp,
  }: RegisterOrgUseCaseRequest): Promise<RegisterOrgUseCaseResponse> {
    const password_hash = await hash(password, 6)

    const orgWithSameEmail = await this.orgRepository.findByEmail(email)

    if (orgWithSameEmail) {
      throw new Error('Organização já existente')
    }

    const org = await this.orgRepository.create({
      name,
      email,
      password_hash,
      responsible_name,
      whatsapp,
      address,
      CEP,
      city,
      state
    })

    return {
      org
    }
  }
}