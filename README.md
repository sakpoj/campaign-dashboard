# Email Campaign Dashboard

A React dashboard for visualizing and filtering email marketing campaigns, deployed automatically to AWS S3 via a CI/CD pipeline built with GitHub Actions and Bash.

**Live Demo:** http://sakpoj-campaign-dashboard.s3-website.us-east-2.amazonaws.com

---

## Features

- Filter campaigns by status: Active, Paused, or Completed
- Reusable React component architecture with props and useState
- Color-coded status badges for quick visual scanning
- Responsive card layout
- Zero-downtime automated deployments on every push to main

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript |
| Hosting | AWS S3 (Static Website Hosting) |
| CI/CD | GitHub Actions |
| Deployment | Bash, AWS CLI |
| Auth | AWS IAM (least-privilege deploy user) |

---

## How the CI/CD Pipeline Works

Every push to the `main` branch triggers the following automated workflow:

```
git push → GitHub Actions triggers → installs dependencies →
configures AWS credentials → runs deploy.sh → syncs build to S3 → live
```

### Pipeline Steps (`.github/workflows/deploy.yml`)

1. **Checkout code** — clones the repo onto a fresh GitHub-hosted Ubuntu runner
2. **Set up Node.js** — installs Node 18
3. **Install dependencies** — runs `npm install`
4. **Configure AWS credentials** — authenticates using encrypted GitHub secrets
5. **Run deploy script** — executes `scripts/deploy.sh`

### Deploy Script (`scripts/deploy.sh`)

```bash
#!/bin/bash
set -e

echo "Building the app..."
npm run build

echo "Deploying to S3..."
aws s3 sync ./build s3://$BUCKET_NAME --delete

echo "Deployment complete!"
```

- `set -e` stops the script immediately if any command fails
- `npm run build` compiles React into static HTML/CSS/JS
- `aws s3 sync` uploads changed files only, keeping deployments fast
- `--delete` removes files from S3 that no longer exist locally

---

## Security

- AWS credentials are stored as encrypted GitHub repository secrets — never hardcoded
- Deployments use a dedicated IAM user (`github-actions-deployer`) with scoped S3 permissions only
- No credentials are ever exposed in logs or source code

---

## Local Development

```bash
# Clone the repo
git clone https://github.com/sakpoj/campaign-dashboard.git
cd campaign-dashboard

# Install dependencies
npm install

# Start development server
npm start
```

---

## Project Structure

```
campaign-dashboard/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions CI/CD pipeline
├── scripts/
│   └── deploy.sh            # Bash deployment script
├── public/
├── src/
│   └── App.js               # Main React component
├── package.json
└── README.md
```
