import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository.ts'
import { expect, describe, it, beforeEach } from 'vitest'
import { RegisterUserUseCase } from '../register-user-use-case.ts'
import { compare } from 'bcryptjs'

let usersRepository: InMemoryUsersRepository
let sut: RegisterUserUseCase

describe('Register User Use Case', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new RegisterUserUseCase(usersRepository)
  })

  it('shoul be able to register a user', async () => {
    const { user } = await sut.execute({
      name: 'wanderson',
      email: 'wanderson.exemplo@gmail.com',
      password: '123456'
    })

    expect(user.id).toEqual(expect.any(String))
  })

    it('should hash user password upon registration', async () => {
    const password = '123456'

    const { user } = await sut.execute({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password,
    })

    const isPasswordCorrectlyHashed = await compare(
      password,
      user.password_hash,
    )

    expect(isPasswordCorrectlyHashed).toBe(true)
  })

  it('should not be able to register with same email twice', async () => {
    const email = 'john.doe@example.com'

    await sut.execute({
      name: 'John Doe',
      email,
      password: '123456',
    })

    await expect(() =>
      sut.execute({
        name: 'John Doe',
        email,
        password: '123456',
      }),
    ).rejects.toBeInstanceOf(Error)
  })
})