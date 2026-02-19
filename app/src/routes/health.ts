import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';

/**
 * Health checks para ECS/ALB (melhores práticas):
 * - /health (ou /health/live): liveness — processo está vivo. Use para ECS container healthCheck e ALB.
 * - /ready (ou /health/ready): readiness — app pode receber tráfego (dependências ok).
 * Sempre retorna 200 quando saudável; qualquer falha deve retornar 5xx para ALB marcar unhealthy.
 */
export async function healthRoutes(fastify: FastifyInstance) {
  const livenessPayload = () => ({
    status: 'ok' as const,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });

  const readinessPayload = () => ({
    status: 'ready' as const,
    timestamp: new Date().toISOString(),
  });

  const sendLiveness = async (_request: FastifyRequest, reply: FastifyReply) => {
    return reply.code(200).send(livenessPayload());
  };

  const sendReadiness = async (_request: FastifyRequest, reply: FastifyReply) => {
    try {
      // Aqui você pode adicionar verificações de dependências (DB, cache, etc.)
      // Se alguma falhar, retorne reply.code(503).send({ status: 'not_ready', ... })
      return reply.code(200).send(readinessPayload());
    } catch {
      return reply.code(503).send({ status: 'not_ready', timestamp: new Date().toISOString() });
    }
  };

  // Liveness (ECS container healthCheck + ALB recomendado)
  fastify.get('/health', sendLiveness);
  fastify.get('/health/live', sendLiveness);

  // Readiness (opcional para ALB target group; use /health para simplicidade)
  fastify.get('/ready', sendReadiness);
  fastify.get('/health/ready', sendReadiness);
}
