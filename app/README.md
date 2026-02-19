# Catalog Service - Ecommerce

Serviço de catálogo para projeto de ecommerce pessoal, construído com Fastify e TypeScript.

## Pré-requisitos

- Node.js >= 20.0.0
- npm >= 10.0.0 ou yarn

## Instalação

```bash
cd app
npm install
cp env.example .env
# Edite .env conforme necessário
```

## Executando

- **Desenvolvimento**: `npm run dev`
- **Build**: `npm run build`
- **Produção**: `npm start`

## Scripts

- `npm run lint` / `npm run lint:fix` — ESLint
- `npm run type-check` — Verificação de tipos

## Documentação da API

Com o servidor rodando: `http://localhost:3000/docs` (Swagger).

## Health check (ECS/ALB)

- **Liveness**: `GET /health` ou `GET /health/live`
- **Readiness**: `GET /ready` ou `GET /health/ready`

## Endpoints

- `GET /health`, `GET /ready`
- `GET /api/v1/products`, `GET /api/v1/products/:id`, `POST /api/v1/products`

## Docker (a partir da raiz do repositório)

```bash
docker build -t catalogservice ./app
docker run -p 3000:3000 catalogservice
```

## Estrutura

```
app/
├── src/
│   ├── config/
│   ├── plugins/
│   ├── routes/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── package.json
├── tsconfig.json
└── Dockerfile
```
