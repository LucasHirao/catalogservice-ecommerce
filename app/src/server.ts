import { buildApp } from './app';
import { env } from './config/env';

async function start() {
  try {
    const app = await buildApp();

    await app.listen({
      port: env.PORT,
      host: env.HOST,
    });

    console.log(`🚀 Servidor rodando em http://${env.HOST}:${env.PORT}`);
    console.log(`📚 Documentação disponível em http://${env.HOST}:${env.PORT}/docs`);
  } catch (error) {
    console.error('Erro ao iniciar o servidor:', error);
    process.exit(1);
  }
}

start();
