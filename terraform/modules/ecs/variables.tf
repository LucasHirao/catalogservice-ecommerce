variable "name_prefix" {
  type        = string
  description = "Prefix for resource names"
}

variable "vpc_id" {
  type        = string
  description = "VPC ID"
}

variable "private_subnet_ids" {
  type        = list(string)
  description = "Private subnet IDs for ECS tasks"
}

variable "target_group_arn" {
  type        = string
  description = "ALB target group ARN"
}

variable "alb_security_group_id" {
  type        = string
  description = "ALB security group ID (allow traffic from ALB to tasks)"
}

variable "ecr_repository_url" {
  type        = string
  description = "ECR repository URL for container image"
}

variable "container_port" {
  type    = number
  default = 3000
}

variable "cpu" {
  type    = number
  default = 256
}

variable "memory" {
  type    = number
  default = 512
}

variable "desired_count" {
  type    = number
  default = 1
}

variable "health_check_path" {
  type    = string
  default = "/health"
}

variable "environment" {
  type    = list(map(string))
  default = []
}

variable "secrets" {
  type    = list(map(string))
  default = []
  sensitive = true
}

variable "assign_public_ip" {
  type    = bool
  default = false
}

variable "fargate_platform_version" {
  type    = string
  default = "1.4.0"
  description = "Fargate platform version (set on ECS service)"
}
