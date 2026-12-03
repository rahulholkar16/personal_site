output "portfolio_url" {
    description = "CloudFront Portfolio Website URL"
    value       = "https://${aws_cloudfront_distribution.portfolio_distribution.domain_name}"
}