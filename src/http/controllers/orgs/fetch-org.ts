import { makeFetchOrgUseCase } from '@/use-cases/factories/make-fetch-org-use-case.ts';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod'

export async function fetchOrgs(request: FastifyRequest, reply: FastifyReply) {
  const orgParamsSchema = z.object({
    orgId: z.string().uuid()
  })

  const {
    orgId
  } = orgParamsSchema.parse(request.params)

  const fetchOrgUseCase = makeFetchOrgUseCase()

  await fetchOrgUseCase.execute({ orgId })

  return reply.status(201).send()
}