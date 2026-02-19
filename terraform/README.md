# Terraform - Catalog Service (ECS Fargate)

Infraestrutura como código para rodar o catalog service em ECS Fargate na AWS. **Usa VPC e subnets existentes** (ex.: ambiente sandbox da Pluralsight); não cria rede.

## Estrutura

```
terraform/
├── modules/
│   ├── network/   # (opcional) VPC/subnets — não usado no sandbox
│   ├── ecr/       # Repositório ECR e lifecycle policy
│   ├── alb/       # Application Load Balancer, target group, listener, health check
│   └── ecs/       # Cluster ECS, task definition (Fargate), service, roles, logs
└── environments/
    └── sandbox/   # Ambiente sandbox — usa VPC/subnets existentes
```

## Pré-requisitos

- Terraform >= 1.5
- AWS CLI configurado (credenciais do ambiente, ex.: Pluralsight sandbox)
- **VPC e subnets existentes**: informe `vpc_id`, `alb_subnet_ids` e `ecs_subnet_ids` no `terraform.tfvars`

## Uso (sandbox Pluralsight)

1. No console AWS do seu sandbox (ou `aws ec2 describe-vpcs`, `aws ec2 describe-subnets`), anote:
   - ID da VPC (ex.: `vpc-xxxxxxxxx`)
   - IDs de pelo menos 2 subnets para ALB e ECS (podem ser as mesmas no sandbox)

2. Copie o exemplo e preencha:

```bash
cd terraform/environments/sandbox
cp terraform.tfvars.example terraform.tfvars
# Edite terraform.tfvars: vpc_id, alb_subnet_ids, ecs_subnet_ids
```

3. Aplique:

```bash
terraform init
terraform plan
terraform apply
```

Saídas importantes após `apply`:

- `alb_dns_name`: DNS do load balancer (acesse `http://<alb_dns_name>`)
- `ecr_repository_url`: URL do repositório para push da imagem
- `ecs_cluster_name` / `ecs_service_name`: use nas variáveis do GitHub (CD)

### Backend remoto (state no S3)

O state do Terraform é gravado em um **bucket S3 já existente** criado pelo repositório **ecommerce-infra-common** na mesma conta AWS. O nome do bucket é `<account_id>-stage-terraform` (ex.: `123456789012-stage-terraform`).

- **No código** estão apenas `key` e `region` do backend (`environments/sandbox/backend.tf`). O **bucket não fica no código**; deve ser passado no `terraform init` via `-backend-config`.
- **Local (primeira vez ou após clone):** crie um arquivo `backend.hcl` (ex.: `bucket = "123456789012-stage-terraform"`) e rode:
  ```bash
  cd terraform/environments/sandbox
  terraform init -backend-config=backend.hcl
  ```
  Adicione `backend.hcl` ao `.gitignore` (já listado); não versionar o nome do bucket.
- **CI (PR/feature):** o workflow de validação roda `terraform init -input=false -backend=false`; não usa state remoto nem credenciais AWS para o backend. Apenas `fmt` e `validate` são executados.
- **CD (deploy):** o workflow obtém o Account ID em runtime (`aws sts get-caller-identity`), monta o nome do bucket (`<account_id>-stage-terraform`), gera `backend.ci.hcl` e roda `terraform init -backend-config=backend.ci.hcl`. Nenhum secret é usado para o nome do bucket.

### Primeiro deploy

1. `terraform apply` cria ECR, ALB, ECS (o service fica em pending até existir imagem no ECR).
2. Build e push da imagem (manual ou via pipeline CD; a aplicação está em `app/`):
   ```bash
   aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com
   docker build -t <ecr_repository_url>:latest ./app
   docker push <ecr_repository_url>:latest
   ```
3. ECS sobe as tasks; ALB health check em `/health` marca os targets como healthy.

## Health check

- **ALB target group**: path `/health`, intervalo 30s, healthy 2, unhealthy 3.
- **ECS task (container)**: `wget -qO- http://localhost:3000/health` no task definition.
A aplicação expõe `/health` (liveness) e `/ready` (readiness); use `/health` para ALB e ECS.

## Pipeline CD (credenciais por ambiente)

A CD usa **credenciais AWS** que você configura por ambiente (ex.: sandbox da Pluralsight):

1. No GitHub: **Settings > Environments** > crie o environment `sandbox` (ou use o do repositório).
2. No environment (ou em Secrets do repositório), adicione:
   - **Secrets**: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` (usuário/role com permissão ECR + ECS no seu sandbox).
3. **Variables** (do environment ou do repositório): `AWS_REGION`, `ECR_REPOSITORY_NAME` (ex.: `catalogservice`), `ECS_CLUSTER_NAME` (ex.: `catalogservice-sandbox-cluster`), `ECS_SERVICE_NAME` (ex.: `catalogservice-sandbox`).

Ao criar novos ambientes (ex.: staging), crie outro environment no GitHub com suas próprias credenciais e variáveis.
