variable "aws_region" {
  type        = string
  default     = "us-east-1"
  description = "AWS region"
}

variable "project_name" {
  type        = string
  default     = "catalogservice"
  description = "Project name used in resource names"
}

# VPC e subnets existentes do ambiente (ex.: Pluralsight sandbox)
variable "vpc_id" {
  type        = string
  description = "ID da VPC existente (ex.: vpc-xxxx do sandbox Pluralsight)"
}

variable "alb_subnet_ids" {
  type        = list(string)
  description = "IDs das subnets existentes para o ALB (geralmente públicas ou com acesso à internet)"
}

variable "ecs_subnet_ids" {
  type        = list(string)
  description = "IDs das subnets existentes para as tasks ECS (podem ser as mesmas do ALB no sandbox)"
}

variable "ecr_repository_name" {
  type    = string
  default = "catalogservice"
}

variable "ecr_image_tag_mutability" {
  type    = string
  default = "MUTABLE"
}

variable "ecr_scan_on_push" {
  type    = bool
  default = true
}

variable "alb_listener_port" {
  type    = number
  default = 80
}

variable "health_check_path" {
  type    = string
  default = "/health"
}

variable "health_check_interval" {
  type    = number
  default = 30
}

variable "health_check_healthy_threshold" {
  type    = number
  default = 2
}

variable "health_check_unhealthy_threshold" {
  type    = number
  default = 3
}

variable "container_port" {
  type    = number
  default = 3000
}

variable "ecs_cpu" {
  type    = number
  default = 256
}

variable "ecs_memory" {
  type    = number
  default = 512
}

variable "ecs_desired_count" {
  type    = number
  default = 1
}

variable "ecs_assign_public_ip" {
  type    = bool
  default = false
}

variable "ecs_fargate_platform_version" {
  type    = string
  default = "1.4.0"
}
