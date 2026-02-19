# catalogservice-ecommerce

Serviço de catálogo para projeto de ecommerce pessoal.

## Estrutura do repositório

- **`app/`** — Aplicação Fastify + TypeScript (API, health check, Docker). Ver [app/README.md](app/README.md).
- **`terraform/`** — Infraestrutura AWS (ECS Fargate, ALB, ECR; usa VPC/subnets existentes). Ver [terraform/README.md](terraform/README.md).
- **`.github/workflows/`** — CI (branch `feature/**` → lint, build, PR para `sandbox`) e CD (push em `sandbox` → build image, ECR, deploy ECS).

## Como rodar a aplicação

```bash
cd app
npm install
cp env.example .env
npm run dev
```

## Como subir a infraestrutura

```bash
cd terraform/environments/sandbox
cp terraform.tfvars.example terraform.tfvars
# Preencha vpc_id, alb_subnet_ids, ecs_subnet_ids
terraform init && terraform plan && terraform apply
```

## CI/CD

- **CI**: push em `feature/**` roda lint, type-check e build na pasta `app` e abre PR para `sandbox`.
- **CD**: push em `sandbox` faz build da imagem a partir de `app/`, push para ECR e atualiza o serviço ECS. Configure no GitHub (environment `sandbox`) os secrets `AWS_ACCESS_KEY_ID` e `AWS_SECRET_ACCESS_KEY` e as variables de região, ECR e ECS.
