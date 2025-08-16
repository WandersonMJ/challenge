import { expect, describe, it, beforeEach } from 'vitest'
import { FetchOrgUseCase } from '../fetch-org-use-case.ts'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'
import { hash } from 'bcryptjs'

let orgRepository: InMemoryOrgsRepository
let sut: FetchOrgUseCase

describe('Fetch Org Use Case', () => {
  beforeEach(() => {
    orgRepository = new InMemoryOrgsRepository()
    sut = new FetchOrgUseCase(orgRepository)
  })

  it('shoul be able to fetch org', async () => {
    const orgRegistered = await orgRepository.create({
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password_hash: await hash('12345', 6),
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    })

    const { org } = await sut.execute({
      orgId: orgRegistered.id
    })

    expect(org).toEqual(expect.objectContaining({
      id: orgRegistered.id
    }))
  })
})