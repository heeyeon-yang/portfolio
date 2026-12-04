# Static site files. Only CloudFront can read them (bucket policy in cdn.tf).
resource "aws_s3_bucket" "site" {
  bucket = "portfolio-heeyeon"
}

resource "aws_s3_bucket_public_access_block" "site" {
  bucket                  = aws_s3_bucket.site.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Resume PDF. Not public; handed out through a 5-minute presigned URL.
resource "aws_s3_bucket" "private" {
  bucket = "portfolio-heeyeon-private"
}

resource "aws_s3_bucket_public_access_block" "private" {
  bucket                  = aws_s3_bucket.private.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Visitor and download counts. One item per counter: id = "visitors" | "resume_downloads".
resource "aws_dynamodb_table" "stats" {
  name           = "portfolio-stats"
  billing_mode   = "PROVISIONED"
  read_capacity  = 1
  write_capacity = 1
  hash_key       = "id"

  attribute {
    name = "id"
    type = "S"
  }

  # Keeps the counts from being wiped by a mistaken destroy.
  lifecycle {
    prevent_destroy = true
  }
}
