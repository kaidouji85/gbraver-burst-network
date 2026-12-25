# GitHub Actions CI環境構築方法

本書ではGitHub Actionsを利用したCI/CD環境の構築方法を説明する。

## 事前作業

- [ここ](https://docs.npmjs.com/trusted-publishers)を参考に、npmとGitHub ActionsをOIDC連携する
- [ここ](https://docs.github.com/ja/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)を参考に、AWSとGitHub ActionsをOIDC連携する
  - AWS IAM IDプロバイダの許可ポリシーは「sls-cli用IAMポリシー」を参照
- serverless dashboardにサインインし、[このページ](https://app.serverless.com/settings/accessKeys)からaccesskeyを生成する

**sls-cli用IAMポリシー**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "slsCli",
      "Effect": "Allow",
      "Action": ["s3:*", "cloudformation:DescribeStackResource", "ssm:GetParameter"],
      "Resource": "*"
    }
  ]
}
```

## Secrets設定

[ここ](https://docs.github.com/ja/actions/security-guides/using-secrets-in-github-actions)を参考にGitHub
ActionsのSecretsを設定する。
以下が設定内容である。

| Name                  | Value                                     |
| --------------------- | ----------------------------------------- |
| SERVERLESS_ACCESS_KEY | serverless dashboardから発行したaccesskey |

## Variables設定

[ここ](https://docs.github.com/ja/actions/security-guides/using-secrets-in-github-actions)を参考にGitHub
ActionsのVariablesを設定する。
以下が設定内容である。

| Name                | Value                                        |
| ------------------- | -------------------------------------------- |
| AWS_REGION          | AWSのリージョン                              |
| AWS_ASSUME_ROLE_ARN | GitHub Actionsに割り当てられるIAMロールのARN |
