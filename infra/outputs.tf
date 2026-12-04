output "api_url" {
  value = aws_apigatewayv2_api.stats.api_endpoint
}

output "site_bucket" {
  value = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  value = aws_cloudfront_distribution.site.id
}
