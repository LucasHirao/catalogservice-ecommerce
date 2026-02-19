import { FastifyInstance } from 'fastify';
import envPlugin from '@fastify/env';

export async function registerEnvPlugin(fastify: FastifyInstance) {
  await fastify.register(envPlugin, {
    confKey: 'config',
    schema: {
      type: 'object',
      required: ['PORT', 'HOST'],
      properties: {
        PORT: { type: 'string', default: '3000' },
        HOST: { type: 'string', default: '0.0.0.0' },
        NODE_ENV: { type: 'string', default: 'development' },
        API_PREFIX: { type: 'string', default: '/api/v1' },
        CORS_ORIGIN: { type: 'string', default: 'http://localhost:3000' },
        RATE_LIMIT_MAX: { type: 'string', default: '100' },
        RATE_LIMIT_TIME_WINDOW: { type: 'string', default: '60000' },
      },
    },
  });
}
