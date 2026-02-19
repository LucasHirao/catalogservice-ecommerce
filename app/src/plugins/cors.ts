import { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import { env } from '../config/env';

export async function corsPlugin(fastify: FastifyInstance) {
  await fastify.register(cors, {
    origin: env.CORS_ORIGIN,
    credentials: true,
  });
}
