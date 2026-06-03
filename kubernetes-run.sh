#!/usr/bin/env bash
set -euo pipefail

kubectl apply -f mongo-kuber.yaml
kubectl apply -f express-kuber.yaml
kubectl apply -f react-kuber.yaml

echo "Application exposed by react-service on NodePort 30000."
echo "For local access without NodePort, run: kubectl port-forward service/react-service 3000:3000"