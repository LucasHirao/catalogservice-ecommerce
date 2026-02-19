import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';

const productSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  category: z.string().min(1),
});

const createProductSchema = productSchema.omit({ id: true });

type Product = z.infer<typeof productSchema>;
type CreateProduct = z.infer<typeof createProductSchema>;

// Mock de dados para exemplo
const products: Product[] = [
  {
    id: '1',
    name: 'Produto Exemplo',
    description: 'Descrição do produto exemplo',
    price: 99.99,
    category: 'Categoria Exemplo',
  },
];

export async function productRoutes(fastify: FastifyInstance) {
  // Listar todos os produtos
  fastify.get(
    '/',
    {
      schema: {
        tags: ['products'],
        summary: 'Listar todos os produtos',
        response: {
          200: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                description: { type: 'string' },
                price: { type: 'number' },
                category: { type: 'string' },
              },
            },
          },
        },
      },
    },
    async (_request: FastifyRequest, _reply: FastifyReply) => {
      return products;
    }
  );

  // Obter produto por ID
  fastify.get(
    '/:id',
    {
      schema: {
        tags: ['products'],
        summary: 'Obter produto por ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string' },
          },
          required: ['id'],
        },
        response: {
          200: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              description: { type: 'string' },
              price: { type: 'number' },
              category: { type: 'string' },
            },
          },
          404: {
            type: 'object',
            properties: {
              error: { type: 'string' },
            },
          },
        },
      },
    },
    async (
      request: FastifyRequest<{ Params: { id: string } }>,
      reply: FastifyReply
    ) => {
      const { id } = request.params;
      const product = products.find((p) => p.id === id);

      if (!product) {
        return reply.code(404).send({ error: 'Produto não encontrado' });
      }

      return product;
    }
  );

  // Criar novo produto
  fastify.post(
    '/',
    {
      schema: {
        tags: ['products'],
        summary: 'Criar novo produto',
        body: {
          type: 'object',
          required: ['name', 'price', 'category'],
          properties: {
            name: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number' },
            category: { type: 'string' },
          },
        },
        response: {
          201: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              description: { type: 'string' },
              price: { type: 'number' },
              category: { type: 'string' },
            },
          },
          400: {
            type: 'object',
            properties: {
              error: { type: 'string' },
            },
          },
        },
      },
    },
    async (
      request: FastifyRequest<{ Body: CreateProduct }>,
      reply: FastifyReply
    ) => {
      try {
        const data = createProductSchema.parse(request.body);
        const newProduct: Product = {
          ...data,
          id: String(products.length + 1),
        };

        products.push(newProduct);
        return reply.code(201).send(newProduct);
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.code(400).send({ error: error.errors });
        }
        throw error;
      }
    }
  );
}
