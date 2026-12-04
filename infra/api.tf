resource "aws_apigatewayv2_api" "stats" {
  name          = "portfolio-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_credentials = false
    allow_headers     = ["content-type"]
    allow_methods     = ["GET", "POST"]
    allow_origins     = ["https://heeyeon-yang.cloud", "https://www.heeyeon-yang.cloud"]
    max_age           = 300
  }
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.stats.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    throttling_burst_limit = 20
    throttling_rate_limit  = 10
  }
}

resource "aws_apigatewayv2_integration" "visitors_get" {
  api_id                 = aws_apigatewayv2_api.stats.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = aws_lambda_function.visitor_counter.arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "visitors_post" {
  api_id                 = aws_apigatewayv2_api.stats.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = aws_lambda_function.visitor_counter.arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "resume" {
  api_id                 = aws_apigatewayv2_api.stats.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = aws_lambda_function.resume_download.arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "visitors_get" {
  api_id    = aws_apigatewayv2_api.stats.id
  route_key = "GET /visitors"
  target    = "integrations/${aws_apigatewayv2_integration.visitors_get.id}"
}

resource "aws_apigatewayv2_route" "visitors_post" {
  api_id    = aws_apigatewayv2_api.stats.id
  route_key = "POST /visitors"
  target    = "integrations/${aws_apigatewayv2_integration.visitors_post.id}"
}

resource "aws_apigatewayv2_route" "resume" {
  api_id    = aws_apigatewayv2_api.stats.id
  route_key = "POST /resume"
  target    = "integrations/${aws_apigatewayv2_integration.resume.id}"
}
