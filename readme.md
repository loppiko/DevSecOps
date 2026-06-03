# DevSecOps Cloud Project

This repository contains a simple containerized MERN application:

- MongoDB database,
- Express backend,
- React frontend served by Nginx.

The project includes a simplified DevSecOps setup with Docker builds, Docker Compose, Kubernetes manifests, GitHub Actions CI, dependency analysis, Trivy image scanning and basic secret management.

## Architecture

React is served by Nginx. Browser requests to `/api/*` are proxied by Nginx to the backend service. Express connects to MongoDB by using `MONGO_URL`.

```mermaid
flowchart LR
    user[User Browser] --> react["React and Nginx"]
    react -->|"/api proxy"| express[Express API]
    express -->|"MongoDB connection"| mongo[(MongoDB)]
```

## Local Run With Docker Compose

Create local environment variables:

```bash
cp .env.example .env
```

Start the full stack:

```bash
docker compose up --build
```

The frontend is available at:

```bash
http://localhost:3000
```

The backend health endpoint is available at:

```bash
http://localhost:3001/health
```

## Docker Image Build

Build images locally:

```bash
./docker-run.sh
```

Use a custom tag:

```bash
IMAGE_TAG="$(git rev-parse --short HEAD)" ./docker-run.sh
```

Push images only when needed:

```bash
PUSH_IMAGES=true IMAGE_TAG="$(git rev-parse --short HEAD)" ./docker-run.sh
```

## Kubernetes Run

The Kubernetes setup contains:

- `mongo-kuber.yaml` with Secret, ConfigMap, PV, PVC, Deployment and Service,
- `express-kuber.yaml` with Deployment and Service,
- `react-kuber.yaml` with Deployment and NodePort Service.

Apply manifests:

```bash
./kubernetes-run.sh
```

Delete manifests:

```bash
./delete-kuber.sh
```

The React service uses NodePort `30000`. For local access through port-forward:

```bash
kubectl port-forward service/react-service 3000:3000
```

Then open:

```bash
http://localhost:3000
```

## Secrets

Do not commit real secrets.

Local secret values should be kept in `.env`, based on `.env.example`. The `.env` files are ignored by Git.

Kubernetes uses `mongo-secret`. The repository contains placeholder values for a lab environment. For a real environment, create the secret outside Git:

```bash
kubectl create secret generic mongo-secret \
  --from-literal=username="$MONGO_USERNAME" \
  --from-literal=password="$MONGO_PASSWORD" \
  --from-literal=root-username="$MONGO_ROOT_USERNAME" \
  --from-literal=root-password="$MONGO_ROOT_PASSWORD"
```

GitHub Actions image publishing requires repository secrets:

- `DOCKERHUB_USERNAME`,
- `DOCKERHUB_TOKEN`.

## CI Pipeline

The pipeline is defined in `.github/workflows/devsecops.yml`.

It runs on pull requests and pushes to `main` or `master`:

- installs backend and frontend dependencies with `npm ci`,
- builds the React frontend,
- builds MongoDB, Express and React Docker images,
- runs `npm audit` for backend and frontend,
- scans Docker images with Trivy,
- uploads security reports as CI artifacts,
- pushes images to Docker Hub on main branch pushes when Docker Hub secrets are configured.

Images are tagged with the commit SHA:

- `loppiko/cloud-project:mongo-<commit-sha>`,
- `loppiko/cloud-project:express-<commit-sha>`,
- `loppiko/cloud-project:react-<commit-sha>`.

## Security Reports

The CI workflow uploads:

- `backend-npm-audit.json`,
- `frontend-npm-audit.json`,
- `frontend-runtime-npm-audit.json`,
- `trivy-mongo.txt`,
- `trivy-express.txt`,
- `trivy-react.txt`.

The vulnerability response process is described in `security-report.md`.