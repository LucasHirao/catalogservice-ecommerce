# State remoto no bucket do ecommerce-infra-common: <account_id>-stage-terraform
# O nome do bucket NÃO fica no código; passe via: terraform init -backend-config=backend.hcl
# Exemplo backend.hcl: bucket = "<account_id>-stage-terraform"
terraform {
  backend "s3" {
    key    = "catalogservice-ecommerce/terraform.tfstate"
    region = "us-east-1"
  }
}
