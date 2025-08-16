import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'
import { expect, describe, it, beforeEach } from 'vitest'
import { RegisterOrgUseCase } from '../register-org-use-case.ts'
import { compare } from 'bcryptjs'

let usersRepository: InMemoryOrgsRepository
let sut: RegisterOrgUseCase

describe('Register Org Use Case', () => {
  beforeEach(() => {
    usersRepository = new InMemoryOrgsRepository()
    sut = new RegisterOrgUseCase(usersRepository)
  })

  it('shoul be able to register a organization', async () => {
    const { org } = await sut.execute({
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password: '123456',
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    })

    expect(org.id).toEqual(expect.any(String))
  })

  it('should hash organization password upon registration', async () => {
    const password = '123456'

    const { org } = await sut.execute({
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password,
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    })

    const isPasswordCorrectlyHashed = await compare(
      password,
      org.password_hash,
    )

    expect(isPasswordCorrectlyHashed).toBe(true)
  })

  it('should not be able to register with same email twice', async () => {
    const email = 'john.doe@example.com'

    await sut.execute({
      name: 'wanderson',
      email,
      password: '123456',
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    })

    await expect(() =>
      sut.execute({
        name: 'wanderson 2',
        email,
        password: '123456',
        address: 'Rua 123',
        CEP: '123-12203',
        city: 'Itapetininga',
        responsible_name: 'Wanderson',
        state: 'SP',
        whatsapp: '1299999999'
      }),
    ).rejects.toBeInstanceOf(Error)
  })
})