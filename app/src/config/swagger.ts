import { FastifySwaggerUiOptions } from '@fastify/swagger-ui';

export const swaggerOptions = {
  openapi: {
    info: {
      title: 'Catalog Service API',
      description: 'API do serviço de catálogo para ecommerce',
      version: '1.0.0',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desenvolvimento',
      },
    ],
    tags: [
      { name: 'health', description: 'Endpoints de saúde do serviço' },
      { name: 'products', description: 'Endpoints de produtos' },
    ],
  },
};

export const swaggerUiOptions: FastifySwaggerUiOptions = {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'list',
    deepLinking: false,
  },
  staticCSP: true,
  transformStaticCSP: (header) => header,
};
