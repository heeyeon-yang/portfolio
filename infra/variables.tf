variable "budget_email" {
  description = "Address that receives budget alerts. Set in terraform.tfvars locally and TF_VAR_budget_email in CI."
  type        = string
}
