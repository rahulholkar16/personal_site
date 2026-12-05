variable "aws_region" {
  description = "The AWS region to create resources in."
  type        = string
  default     = "ap-south-1"
}

variable "bucket_name" {
  description = "The name of the S3 bucket."
  type        = string
}

locals {
  origin_id = "S3-${aws_s3_bucket.portfolio_bucket.id}"
}

variable "remote_state_bucket_name" {
  description = "The name of the S3 bucket for remote state storage."
  type        = string
}