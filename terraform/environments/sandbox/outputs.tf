output "vpc_id" {
  value = var.vpc_id
}

output "alb_dns_name" {
  value       = module.alb.alb_dns_name
  description = "ALB DNS name - use http://<this> to access the app"
}

output "ecr_repository_url" {
  value = module.ecr.repository_url
}

output "ecs_cluster_name" {
  value = module.ecs.cluster_id
}

output "ecs_service_name" {
  value = module.ecs.service_name
}

output "app_url" {
  value       = "http://${module.alb.alb_dns_name}"
  description = "Application URL (HTTP)"
}
