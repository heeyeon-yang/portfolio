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
    # Ignored (see lifecycle below): the console sets the heeyeonyang.com certificate.
    acm_certificate_arn      = "arn:aws:acm:us-east-1:808025931283:certificate/adc6537c-f8dc-4c54-8ae0-f17172731a9c"
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.3_2025"
  }

  tags = {
    Name = "heeyeon-portfolio-distribution"
  }

  # The site moved to heeyeonyang.com (2026-12). Its hosted zone, certificate and
  # alias records were made in the console, and the console owns the aliases and
  # certificate here.
  lifecycle {
    ignore_changes = [aliases, viewer_certificate]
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

# ---------- Old domain (heeyeon-yang.cloud) ----------
# The site moved to heeyeonyang.com. The old zone, its records and the old
# certificate are dropped from state without being destroyed here (the CI role
# may not delete zones or certificates); they are deleted in the console.

removed {
  from = aws_acm_certificate.site
  lifecycle {
    destroy = false
  }
}

removed {
  from = aws_route53_zone.site
  lifecycle {
    destroy = false
  }
}

removed {
  from = aws_route53_record.cert_validation
  lifecycle {
    destroy = false
  }
}

removed {
  from = aws_route53_record.apex
  lifecycle {
    destroy = false
  }
}

removed {
  from = aws_route53_record.www
  lifecycle {
    destroy = false
  }
}
