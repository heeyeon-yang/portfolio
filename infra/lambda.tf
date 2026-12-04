# Each function is a single lambda_function.py, zipped from backend/.

data "archive_file" "visitor_counter" {
  type        = "zip"
  source_file = "${path.module}/../backend/visitor_counter/lambda_function.py"
  output_path = "${path.module}/build/visitor_counter.zip"
}

data "archive_file" "resume_download" {
  type        = "zip"
  source_file = "${path.module}/../backend/resume_download/lambda_function.py"
  output_path = "${path.module}/build/resume_download.zip"
}

data "aws_iam_policy_document" "lambda_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

# ---------- visitor counter: GET/POST /visitors ----------

resource "aws_iam_role" "visitor_counter" {
  name               = "portfolio-visitor-counter-role"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

resource "aws_iam_policy" "visitor_counter" {
  name = "portfolio-visitor-counter-rolePolicy"
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = ["dynamodb:UpdateItem", "dynamodb:GetItem"]
      Resource = aws_dynamodb_table.stats.arn
    }]
  })
}

resource "aws_iam_role_policy_attachment" "visitor_counter" {
  role       = aws_iam_role.visitor_counter.name
  policy_arn = aws_iam_policy.visitor_counter.arn
}

resource "aws_iam_role_policy_attachment" "visitor_counter_basic" {
  role       = aws_iam_role.visitor_counter.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_cloudwatch_log_group" "visitor_counter" {
  name = "/aws/lambda/portfolio-visitor-counter"
}

resource "aws_lambda_function" "visitor_counter" {
  function_name    = "portfolio-visitor-counter"
  role             = aws_iam_role.visitor_counter.arn
  runtime          = "python3.14"
  handler          = "lambda_function.lambda_handler"
  filename         = data.archive_file.visitor_counter.output_path
  source_code_hash = data.archive_file.visitor_counter.output_base64sha256
  memory_size      = 128
  timeout          = 3

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.stats.name
    }
  }

  depends_on = [aws_cloudwatch_log_group.visitor_counter]
}

resource "aws_lambda_permission" "visitor_counter" {
  statement_id  = "88dde0ea-f7d3-59f9-b663-aed0aeed12b1"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.visitor_counter.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.stats.execution_arn}/*/*/visitors"
}

# ---------- resume download: POST /resume ----------

resource "aws_iam_role" "resume_download" {
  name               = "portfolio-resume-download-role"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

resource "aws_iam_policy" "resume_download" {
  name = "portfolio-resume-download-rolePolicy"
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "s3:GetObject"
        Resource = "${aws_s3_bucket.private.arn}/resume/*"
      },
      {
        Effect   = "Allow"
        Action   = "dynamodb:UpdateItem"
        Resource = aws_dynamodb_table.stats.arn
      },
    ]
  })
}

resource "aws_iam_role_policy_attachment" "resume_download" {
  role       = aws_iam_role.resume_download.name
  policy_arn = aws_iam_policy.resume_download.arn
}

resource "aws_iam_role_policy_attachment" "resume_download_basic" {
  role       = aws_iam_role.resume_download.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_cloudwatch_log_group" "resume_download" {
  name = "/aws/lambda/portfolio-resume-download"
}

resource "aws_lambda_function" "resume_download" {
  function_name    = "portfolio-resume-download"
  role             = aws_iam_role.resume_download.arn
  runtime          = "python3.14"
  handler          = "lambda_function.lambda_handler"
  filename         = data.archive_file.resume_download.output_path
  source_code_hash = data.archive_file.resume_download.output_base64sha256
  memory_size      = 128
  timeout          = 3

  environment {
    variables = {
      TABLE_NAME  = aws_dynamodb_table.stats.name
      BUCKET_NAME = aws_s3_bucket.private.bucket
      OBJECT_KEY  = "resume/Resume_Heeyeon_Yang.pdf"
    }
  }

  depends_on = [aws_cloudwatch_log_group.resume_download]
}

resource "aws_lambda_permission" "resume_download" {
  statement_id  = "9a8383da-cd6a-5f4a-8d5f-bb6283bde240"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.resume_download.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.stats.execution_arn}/*/*/resume"
}
