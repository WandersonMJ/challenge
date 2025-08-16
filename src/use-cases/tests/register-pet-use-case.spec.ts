import { InMemoryPetRepository } from '@/repositories/in-memory/in-memory-pets-repository.ts'
import { expect, describe, it, beforeEach } from 'vitest'
import { RegisterPetUseCase } from '../register-pet-use-case.ts'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'
import { hash } from 'bcryptjs'

let petRepository: InMemoryPetRepository
let orgRepository: InMemoryOrgsRepository
let sut: RegisterPetUseCase

describe('Register Pet Use Case', () => {
  beforeEach(() => {
    petRepository = new InMemoryPetRepository()
    orgRepository = new InMemoryOrgsRepository()
    sut = new RegisterPetUseCase(petRepository, orgRepository)
  })

  it('shoul be able to register a pet', async () => {
    const org = await orgRepository.create({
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

    const { pet } = await sut.execute({
      name: 'dante',
      age: '10',
      energy_level: '10',
      enviroment: '10',
      idepence_level: '123',
      org_id: org.id,
      size: '123',
      description: '123'
    })

    expect(pet.id).toEqual(expect.any(String))
  })
})