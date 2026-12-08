# Personal Portfolio — AWS DevSecOps CI/CD

A personal portfolio built with Next.js and TypeScript, backed by a DevSecOps pipeline that automates security checks, static application builds, and AWS infrastructure provisioning.

## Architecture

![DevSecOps Architecture](./docs/arc.png)

The pipeline runs on a Jenkins agent labeled `dev`, builds a static website using Docker, and uses Terraform to provision AWS infrastructure and publish the generated files. Amazon S3 is configured as a private origin for CloudFront, with Origin Access Control (OAC) and HTTPS redirection.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| CI/CD | Jenkins, Git, GitHub |
| Build | Docker multi-stage builds, Buildx |
| Security | Gitleaks, SonarQube, Trivy |
| Infrastructure as Code | Terraform |
| Cloud | Amazon S3, CloudFront, AWS IAM |

## CI/CD Pipeline

| Stage | Purpose |
| --- | --- |
| Clone Repository | Checkout the main branch |
| Parallel Security Scans | Detect secrets with Gitleaks, analyze code with SonarQube, and scan filesystem vulnerabilities with Trivy |
| SonarQube Quality Gate | Wait for quality gate results and abort on failure |
| Docker Build | Export static assets to `out/` and build a scannable builder image |
| Trivy Image Scan | Fail the pipeline on critical image vulnerabilities |
| Verify Build | Confirm that `out/index.html` exists |
| Terraform Init | Initialize Terraform with the configured remote backend |
| Terraform Plan | Generate and save the infrastructure execution plan |
| Terraform Apply | Apply the saved plan and manage S3 objects |
| Post-build Actions | Archive scan reports, send email notifications, and clean build caches |

Filesystem vulnerability scanning fails on HIGH and CRITICAL findings. Image scanning fails on CRITICAL findings. The SonarQube quality gate has a ten-minute timeout.

## AWS Infrastructure

Terraform configuration in `infra/` defines:

- An S3 bucket with all four public-access block settings enabled.
- CloudFront distribution with HTTPS redirection and `index.html` as the default root object.
- Origin Access Control using SigV4 request signing.
- An S3 bucket policy that allows CloudFront to read objects from the configured distribution.
- S3 objects created from the static build output with content types assigned according to file extensions.

These resources describe the intended deployment architecture; successful provisioning depends on AWS permissions, account eligibility, and pipeline execution.

## Getting Started

### Local Development

Prerequisites: Node.js, npm and Git.

```bash
git clone https://github.com/rahulholkar16/personal_site.git
cd personal_site
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

### Build Static Assets

With Docker and Buildx installed:

```bash
docker buildx build --target export --output type=local,dest=./out .
```

The multi-stage Dockerfile installs dependencies, builds the Next.js application, and exports the generated static assets without shipping the Node.js runtime.

### Jenkins Setup

Configure a Jenkins agent with the label `dev` and install Git, Docker with Buildx, Terraform, Gitleaks, and Trivy. Configure the SonarQube integration, scanner tool named `sonar-scanner`, quality gate webhook, and email notifications.

Required Jenkins credentials:

| Credential ID | Type | Purpose |
| --- | --- | --- |
| `terraform-backend-config` | Secret file | Terraform backend configuration |
| `bucket_name` | Secret text | Target S3 bucket name |

Configure AWS authentication through an appropriate IAM role with the permissions required by Terraform. Do not commit AWS credentials or backend secrets to source control.

### Infrastructure Deployment

The Jenkins pipeline runs Terraform init, plan, and apply from the `infra/` directory after the build and security checks. The current pipeline automatically applies its saved plan; review infrastructure changes and AWS costs before triggering it.

## Security Reports

Jenkins archives the following JSON reports as build artifacts when available:

- `gitleaks-report.json`
- `trivy-report.json`
- `trivy-image-report.json`

## Project Structure

```text
personal_site/
├── docs/
│   └── arc.png
├── infra/             # Terraform configuration
├── Dockerfile         # Multi-stage static build
├── Jenkinsfile        # DevSecOps pipeline
├── package.json       # Application dependencies
└── README.md
```

## Author

**Rahul Pal** — B.Tech CSE student exploring Cloud Engineering, DevOps and DevSecOps through hands-on projects.

[GitHub](https://github.com/rahulholkar16) · [LinkedIn](https://www.linkedin.com/in/rahulpal01/)
