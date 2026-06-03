#!/usr/bin/env bash
set -euo pipefail

kubectl delete -f mongo-kuber.yaml
kubectl delete -f express-kuber.yaml
kubectl delete -f react-kuber.yaml