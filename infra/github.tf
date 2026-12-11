# Roles that GitHub Actions assumes through OIDC, so no access keys are stored in GitHub.
# The OIDC provider already exists in this account, so it is read, not created.
#
# Changes to this file must be applied from a local machine:
# the CI role is not allowed to edit these two roles (it could otherwise widen its own access).

locals {
  github_owner     = "heeyeon-yang"
  github_owner_id  = "297947091"
  github_repo_name = "portfolio"
  github_repo_id   = "1439410643"
  account_id   = data.aws_caller_identity.current.account_id
  state_bucket = "portfolio-heeyeon-tfstate"
}

data "aws_iam_openid_connect_provider" "github" {
  url = "https://token.actions.githubusercontent.com"
}

data "aws_iam_policy_document" "github_trust" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [data.aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    # Only workflows running on the main branch of this repo.
    # This GitHub account sends the sub claim with immutable owner/repo IDs
    # (owner@id/repo@id). The plain name form is kept in case that setting changes.
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values = [
        "repo:${local.github_owner}@${local.github_owner_id}/${local.github_repo_name}@${local.github_repo_id}:ref:refs/heads/main",
        "repo:${local.github_owner}/${local.github_repo_name}:ref:refs/heads/main",
      ]
    }
  }
}

# ---------- Front end: S3 sync + CloudFront invalidation ----------

resource "aws_iam_role" "gha_frontend" {
  name               = "gha-portfolio-frontend"
  assume_role_policy = data.aws_iam_policy_document.github_trust.json
}

data "aws_iam_policy_document" "gha_frontend" {
  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.site.arn]
  }

  statement {
    actions   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]
  }

  statement {
    actions   = ["cloudfront:CreateInvalidation", "cloudfront:GetInvalidation"]
    resources = [aws_cloudfront_distribution.site.arn]
  }
}

resource "aws_iam_role_policy" "gha_frontend" {
  name   = "deploy-site"
  role   = aws_iam_role.gha_frontend.id
  policy = data.aws_iam_policy_document.gha_frontend.json
}

# ---------- Back end: terraform plan/apply ----------
# Read access comes from the AWS managed ReadOnlyAccess policy (terraform refresh reads many attributes).
# Write access is limited to the resources of this site.

resource "aws_iam_role" "gha_terraform" {
  name               = "gha-portfolio-terraform"
  assume_role_policy = data.aws_iam_policy_document.github_trust.json
}

resource "aws_iam_role_policy_attachment" "gha_terraform_read" {
  role       = aws_iam_role.gha_terraform.name
  policy_arn = "arn:aws:iam::aws:policy/ReadOnlyAccess"
}

data "aws_iam_policy_document" "gha_terraform" {
  statement {
    sid       = "StateBucket"
    actions   = ["s3:ListBucket"]
    resources = ["arn:aws:s3:::${local.state_bucket}"]
  }

  statement {
    sid       = "StateObjects"
    actions   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = ["arn:aws:s3:::${local.state_bucket}/portfolio/*"]
  }

  statement {
    sid     = "SiteBuckets"
    actions = ["s3:PutBucket*", "s3:PutEncryptionConfiguration", "s3:DeleteBucketPolicy"]
    resources = [
      aws_s3_bucket.site.arn,
      aws_s3_bucket.private.arn,
    ]
  }

  statement {
    sid = "Table"
    actions = [
      "dynamodb:UpdateTable",
      "dynamodb:UpdateContinuousBackups",
      "dynamodb:UpdateTimeToLive",
      "dynamodb:TagResource",
      "dynamodb:UntagResource",
    ]
    resources = [aws_dynamodb_table.stats.arn]
  }

  statement {
    sid = "Functions"
    actions = [
      "lambda:UpdateFunctionCode",
      "lambda:UpdateFunctionConfiguration",
      "lambda:AddPermission",
      "lambda:RemovePermission",
      "lambda:TagResource",
      "lambda:UntagResource",
    ]
    resources = ["arn:aws:lambda:ap-northeast-2:${local.account_id}:function:portfolio-*"]
  }

  statement {
    sid = "FunctionRoles"
    actions = [
      "iam:UpdateAssumeRolePolicy",
      "iam:AttachRolePolicy",
      "iam:DetachRolePolicy",
      "iam:PutRolePolicy",
      "iam:DeleteRolePolicy",
      "iam:TagRole",
      "iam:UntagRole",
      "iam:PassRole",
    ]
    resources = ["arn:aws:iam::${local.account_id}:role/portfolio-*"]
  }

  statement {
    sid = "FunctionPolicies"
    actions = [
      "iam:CreatePolicyVersion",
      "iam:DeletePolicyVersion",
      "iam:TagPolicy",
      "iam:UntagPolicy",
    ]
    resources = ["arn:aws:iam::${local.account_id}:policy/portfolio-*"]
  }

  statement {
    sid = "LogGroups"
    actions = [
      "logs:PutRetentionPolicy",
      "logs:DeleteRetentionPolicy",
      "logs:TagResource",
      "logs:UntagResource",
    ]
    resources = ["arn:aws:logs:ap-northeast-2:${local.account_id}:log-group:/aws/lambda/portfolio-*"]
  }

  statement {
    sid     = "Api"
    actions = ["apigateway:PATCH", "apigateway:POST", "apigateway:PUT", "apigateway:DELETE"]
    resources = [
      aws_apigatewayv2_api.stats.arn,
      "${aws_apigatewayv2_api.stats.arn}/*",
      "arn:aws:apigateway:ap-northeast-2::/tags/*",
    ]
  }

  statement {
    sid     = "Cdn"
    actions = ["cloudfront:UpdateDistribution", "cloudfront:UpdateOriginAccessControl", "cloudfront:TagResource", "cloudfront:UntagResource"]
    resources = [
      aws_cloudfront_distribution.site.arn,
      aws_cloudfront_origin_access_control.site.arn,
    ]
  }

  statement {
    sid       = "Dns"
    actions   = ["route53:ChangeResourceRecordSets", "route53:ChangeTagsForResource"]
    # Old heeyeon-yang.cloud zone, kept as a literal so this policy (local apply only)
    # does not change. Point it at the new zone on the next local apply, or drop it.
    resources = ["arn:aws:route53:::hostedzone/Z0133727V2WL2YHTKCOR"]
  }

  statement {
    sid       = "Budget"
    actions   = ["budgets:ModifyBudget"]
    resources = [aws_budgets_budget.monthly.arn]
  }
}

resource "aws_iam_role_policy" "gha_terraform" {
  name   = "apply-portfolio"
  role   = aws_iam_role.gha_terraform.id
  policy = data.aws_iam_policy_document.gha_terraform.json
}

output "gha_frontend_role_arn" {
  value = aws_iam_role.gha_frontend.arn
}

output "gha_terraform_role_arn" {
  value = aws_iam_role.gha_terraform.arn
}
