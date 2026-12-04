resource "aws_budgets_budget" "monthly" {
  name              = "resume-monthly-1usd"
  budget_type       = "COST"
  limit_amount      = "2.0"
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  time_period_start = "2026-11-01_00:00"

  notification {
    comparison_operator        = "GREATER_THAN"
    notification_type          = "ACTUAL"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    subscriber_email_addresses = [var.budget_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    notification_type          = "FORECASTED"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    subscriber_email_addresses = [var.budget_email]
  }

  # The console set metrics = UnblendedCost. The provider only accepts metrics together with
  # filter_expression, so leave the existing value alone instead of clearing it.
  lifecycle {
    ignore_changes = [metrics]
  }
}
