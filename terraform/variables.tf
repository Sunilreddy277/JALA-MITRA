variable "aws_region" {
  description = "AWS region for the JALA MITRA demo host"
  type        = string
  default     = "ap-south-1"
}

variable "instance_type" {
  description = "EC2 instance type. Check current pricing before deployment."
  type        = string
  default     = "t3.small"
}

variable "key_name" {
  description = "Existing EC2 key pair name in the selected region"
  type        = string
  default     = "project-key"
}

variable "allowed_ssh_cidr" {
  description = "Your public IP in CIDR notation, for example 203.0.113.10/32"
  type        = string
}

variable "project_name" {
  type    = string
  default = "jala-mitra"
}
