#S3 Bucket to store the portfolio files
resource "aws_s3_bucket" "portfolio_bucket" {
    bucket = var.bucket_name
}

# AWS S3 Bucket Public Access Block to restrict public access to the bucket
resource "aws_s3_bucket_public_access_block" "portfolio_bucket_public_access_block" {
    bucket = aws_s3_bucket.portfolio_bucket.id

    block_public_acls       = true
    block_public_policy     = true
    ignore_public_acls      = true
    restrict_public_buckets = true
}

# AWS S3 Bucket Policy to allow CloudFront to access the S3 bucket
resource "aws_cloudfront_origin_access_control" "portfolio_bucket_oac" {
    name                              = "portfolio-bucket-oac"
    description                       = "Origin Access Control for Portfolio Bucket."
    origin_access_control_origin_type = "s3"
    signing_behavior                  = "always"
    signing_protocol                  = "sigv4"
}

# AWS S3 Bucket Policy to allow CloudFront to access the S3 bucket
resource "aws_s3_bucket_policy" "portfolio_bucket_policy" {
    bucket     = aws_s3_bucket.portfolio_bucket.id
    depends_on = [aws_s3_bucket_public_access_block.portfolio_bucket_public_access_block]
    policy     = data.aws_iam_policy_document.allow_access_from_another_account.json
}

# AWS IAM Policy Document to allow CloudFront to access the S3 bucket
data "aws_iam_policy_document" "allow_access_from_another_account" {
    statement {
        sid    = "AllowCloudFrontAccess"
        effect = "Allow"

        principals {
            type        = "Service"
            identifiers = ["cloudfront.amazonaws.com"]
        }

        actions   = ["s3:GetObject",]
        resources = ["${aws_s3_bucket.portfolio_bucket.arn}/*",]

        condition {
            test = "StringEquals"
            variable = "AWS:SourceArn"
            values = [aws_cloudfront_distribution.portfolio_distribution.arn]
        }
    }
}

# AWS CloudFront Distribution to serve the portfolio files from the S3 bucket
resource "aws_s3_object" "portfolio_files" {
    bucket   = aws_s3_bucket.portfolio_bucket.id
    for_each = fileset("${path.module}/../out", "**")
    key      = each.value
    source   = "${path.module}/../out/${each.value}"

    etag         = filemd5("${path.module}/../out/${each.value}")
    content_type = lookup(
        {
            ".html" = "text/html",
            ".css"  = "text/css",
            ".js"   = "application/javascript",
            ".png"  = "image/png",
            ".jpg"  = "image/jpeg",
            ".jpeg" = "image/jpeg",
            ".gif"  = "image/gif",
            ".svg"  = "image/svg+xml",
            ".ico"  = "image/x-icon",
        },
        regex(".*(\\.[^.]*)$", each.value)[0],
        "application/octet-stream"
    )
}

# AWS CloudFront Distribution to serve the portfolio files from the S3 bucket
resource "aws_cloudfront_distribution" "portfolio_distribution" {
    origin {
        domain_name              = aws_s3_bucket.portfolio_bucket.bucket_regional_domain_name
        origin_access_control_id = aws_cloudfront_origin_access_control.portfolio_bucket_oac.id
        origin_id                = local.origin_id
    }

    enabled             = true
    is_ipv6_enabled     = true
    comment             = "Some comment"
    default_root_object = "index.html"

    default_cache_behavior {
        allowed_methods  = ["GET", "HEAD"]
        cached_methods   = ["GET", "HEAD"]
        target_origin_id = local.origin_id

        forwarded_values {
            query_string = false

            cookies {
                forward = "none"
            }
        }

        viewer_protocol_policy = "redirect-to-https"
        min_ttl                = 0
        default_ttl            = 3600
        max_ttl                = 86400
    }

    price_class = "PriceClass_100"

    restrictions {
        geo_restriction {
            restriction_type = "none"
        }
    }

    viewer_certificate {
        cloudfront_default_certificate = true
    }
}