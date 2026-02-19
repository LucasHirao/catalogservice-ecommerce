import Fastify, { FastifyInstance } from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { env } from './config/env';
import { swaggerOptions, swaggerUiOptions } from './config/swagger';
import { corsPlugin } from './plugins/cors';
import { helmetPlugin } from './plugins/helmet';
import { rateLimitPlugin } from './plugins/rateLimit';
import { healthRoutes } from './routes/health';
import { productRoutes } from './routes/products';

export async function buildApp(): Promise<FastifyInstance> {
  const fastify = Fastify({
    logger: {
      level: env.NODE_ENV === 'production' ? 'info' : 'debug',
      transport:
        env.NODE_ENV === 'development'
          ? {
              target: 'pino-pretty',
              options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
    },
  });

  // Registrar plugins de segurança e configuração
  await fastify.register(helmetPlugin);
  await fastify.register(corsPlugin);
  await fastify.register(rateLimitPlugin);

  // Registrar Swagger
  await fastify.register(swagger, swaggerOptions);
  await fastify.register(swaggerUi, swaggerUiOptions);

  // Registrar rotas
  await fastify.register(healthRoutes);
  await fastify.register(productRoutes, { prefix: `${env.API_PREFIX}/products` });

  // Tratamento global de erros
  fastify.setErrorHandler((error, _request, reply) => {
    fastify.log.error(error);

    const fastifyError = error as {
      validation?: unknown;
      statusCode?: number;
      message?: string;
    };

    if (fastifyError.validation) {
      return reply.code(400).send({
        error: 'Erro de validação',
        details: fastifyError.validation,
      });
    }

    const statusCode = fastifyError.statusCode || 500;
    const message = env.NODE_ENV === 'production' 
      ? 'Erro interno do servidor' 
      : (error instanceof Error ? error.message : 'Erro desconhecido');

    return reply.code(statusCode).send({
      error: message,
    });
  });

  // Handler para rotas não encontradas
  fastify.setNotFoundHandler((request, reply) => {
    reply.code(404).send({
      error: 'Rota não encontrada',
      path: request.url,
    });
  });

  return fastify;
}
