# ---------- Certificate (us-east-1, required by CloudFront) ----------

resource "aws_acm_certificate" "site" {
  provider                  = aws.us_east_1
  domain_name               = "heeyeon-yang.cloud"
  subject_alternative_names = ["*.heeyeon-yang.cloud", "heeyeon-yang.cloud"]
  validation_method         = "DNS"
  key_algorithm             = "RSA_2048"

  lifecycle {
    create_before_destroy = true
  }
}

# The site moved to heeyeonyang.com (2026-12). Its hosted zone, certificate and
# apex/www alias records were made in the console. They are read here, not managed:
# the CI role may only change records in the old zone, and widening it means a
# local apply of github.tf. The old heeyeon-yang.cloud zone and certificate below
# stay as they are until that cleanup.
data "aws_acm_certificate" "site_new" {
  provider    = aws.us_east_1
  domain      = "heeyeonyang.com"
  statuses    = ["ISSUED"]
  most_recent = true
}

# ---------- CloudFront ----------

resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "oac-portfolio-heeyeon.s3.ap-northeast-2.amazonaws.co-mvywce90xii"
  description                       = "Created by CloudFront"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

locals {
  site_origin_id = "portfolio-heeyeon.s3.ap-northeast-2.amazonaws.com-mvyw9efbjpr"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  aliases             = ["heeyeonyang.com", "www.heeyeonyang.com"]
  default_root_object = "index.html"
  http_version        = "http2"
  is_ipv6_enabled     = true
  price_class         = "PriceClass_All"

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = local.site_origin_id
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id       = local.site_origin_id
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true
    cache_policy_id        = "658327ea-f89d-4fab-a63d-7e88639e58f6" # AWS managed CachingOptimized
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = data.aws_acm_certificate.site_new.arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.3_2025"
  }

  tags = {
    Name = "heeyeon-portfolio-distribution"
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = jsonencode({
    Version = "2008-10-17"
    Id      = "PolicyForCloudFrontPrivateContent"
    Statement = [{
      Sid       = "AllowCloudFrontServicePrincipal"
      Effect    = "Allow"
      Principal = { Service = "cloudfront.amazonaws.com" }
      Action    = "s3:GetObject"
      Resource  = "${aws_s3_bucket.site.arn}/*"
      Condition = {
        StringEquals = { "AWS:SourceArn" = aws_cloudfront_distribution.site.arn }
      }
    }]
  })
}

# ---------- Route 53 ----------

resource "aws_route53_zone" "site" {
  name    = "heeyeon-yang.cloud"
  comment = ""
}

locals {
  # The apex and wildcard names share one validation record.
  cert_validation = one(distinct([
    for o in aws_acm_certificate.site.domain_validation_options : {
      name   = o.resource_record_name
      type   = o.resource_record_type
      record = o.resource_record_value
    }
  ]))
}

resource "aws_route53_record" "cert_validation" {
  zone_id = aws_route53_zone.site.zone_id
  name    = local.cert_validation.name
  type    = local.cert_validation.type
  ttl     = 300
  records = [local.cert_validation.record]
}

resource "aws_route53_record" "apex" {
  zone_id = aws_route53_zone.site.zone_id
  name    = "heeyeon-yang.cloud"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.site.zone_id
  name    = "www.heeyeon-yang.cloud"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}
