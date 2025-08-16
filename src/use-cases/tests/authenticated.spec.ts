import { expect, describe, it, beforeEach } from 'vitest'
import { AuthenticateUseCase } from '../authenticate.ts'
import { hash } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository.ts'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'

let usersRepository: InMemoryUsersRepository
let orgsRepository: InMemoryOrgsRepository
let sut: AuthenticateUseCase

describe('Authenticate Use Case', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    orgsRepository = new InMemoryOrgsRepository()
    sut = new AuthenticateUseCase(usersRepository, orgsRepository)
  })

  it('should be able to authenticate as a user', async () => {
    await usersRepository.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password_hash: await hash('123456', 6),
    })

    const { userOrOrg } = await sut.execute({
      email: 'john.doe@example.com',
      password: '123456',
    })

    expect(userOrOrg.id).toEqual(expect.any(String))
  })

    it('should be able to authenticate as a organization', async () => {
    await orgsRepository.create({
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password_hash: await hash('123456', 6),
      address: 'Rua 123',
      CEP: '123-12203',
      city: 'Itapetininga',
      responsible_name: 'Wanderson',
      state: 'SP',
      whatsapp: '1299999999'
    })

    const { userOrOrg } = await sut.execute({
      email: 'wanderson.exemplo@gmail.com',
      password: '123456',
    })

    expect(userOrOrg.id).toEqual(expect.any(String))
  })

  it('should not be able to authenticate with wrong email', async () => {
    await expect(() =>
      sut.execute({
        email: 'john.doe1@example.com',
        password: '123456',
      }),
    ).rejects.toBeInstanceOf(Error)
  })

  it('should not be able to authenticate with wrong password', async () => {
    await usersRepository.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password_hash: await hash('123456', 6),
    })

    await expect(() =>
      sut.execute({
        email: 'john.doe@example.com',
        password: '123457',
      }),
    ).rejects.toBeInstanceOf(Error)
  })
})
