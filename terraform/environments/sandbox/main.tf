terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
  default_tags {
    tags = {
      Environment = "sandbox"
      Project     = var.project_name
      ManagedBy   = "terraform"
    }
  }
}

locals {
  name_prefix = "${var.project_name}-sandbox"
}

data "aws_caller_identity" "current" {}

# Usa VPC e subnets existentes do ambiente (ex.: Pluralsight sandbox)

# ECR
module "ecr" {
  source = "../../modules/ecr"

  name_prefix       = local.name_prefix
  repository_name   = var.ecr_repository_name
  image_tag_mutability = var.ecr_image_tag_mutability
  scan_on_push      = var.ecr_scan_on_push
}

# ALB
module "alb" {
  source = "../../modules/alb"

  name_prefix                      = local.name_prefix
  vpc_id                           = var.vpc_id
  public_subnet_ids                = var.alb_subnet_ids
  health_check_path                = var.health_check_path
  health_check_interval            = var.health_check_interval
  health_check_healthy_threshold   = var.health_check_healthy_threshold
  health_check_unhealthy_threshold = var.health_check_unhealthy_threshold
  listener_port                    = var.alb_listener_port
  target_group_port                = var.container_port
}

# ECS
module "ecs" {
  source = "../../modules/ecs"

  name_prefix              = local.name_prefix
  vpc_id                   = var.vpc_id
  private_subnet_ids       = var.ecs_subnet_ids
  target_group_arn         = module.alb.target_group_arn
  alb_security_group_id    = module.alb.alb_security_group_id
  ecr_repository_url       = module.ecr.repository_url
  container_port           = var.container_port
  cpu                      = var.ecs_cpu
  memory                   = var.ecs_memory
  desired_count            = var.ecs_desired_count
  health_check_path        = var.health_check_path
  assign_public_ip         = var.ecs_assign_public_ip
  fargate_platform_version = var.ecs_fargate_platform_version

  environment = [
    { name = "NODE_ENV", value = "production" },
    { name = "PORT", value = tostring(var.container_port) },
    { name = "HOST", value = "0.0.0.0" },
  ]
}
