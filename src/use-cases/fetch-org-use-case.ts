import type { OrgsRepository } from '@/repositories/org-repository.ts'
import type { Org } from '@prisma/client'

export interface FetchOrgUseCaseRequest {
  orgId: string
}

interface FetchOrgUseCaseResponse {
  org: Org
}

export class FetchOrgUseCase {
  constructor(
    private orgRepository: OrgsRepository
  ) {
    this.orgRepository = orgRepository
  }

  async execute({
    orgId
  }: FetchOrgUseCaseRequest): Promise<FetchOrgUseCaseResponse> {
    const org = await this.orgRepository.findById(orgId)

    if (!org) {
      throw new Error('Recurso não encontrado.')
    }

    return {
      org
    }
  }
}