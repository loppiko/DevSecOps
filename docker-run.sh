#!/usr/bin/env bash
set -euo pipefail

IMAGE_REPOSITORY="${IMAGE_REPOSITORY:-loppiko/cloud-project}"
IMAGE_TAG="${IMAGE_TAG:-local}"

docker build -t "${IMAGE_REPOSITORY}:mongo-${IMAGE_TAG}" -f Dockerfile.mongo .
docker build -t "${IMAGE_REPOSITORY}:express-${IMAGE_TAG}" -f Dockerfile.express .
docker build -t "${IMAGE_REPOSITORY}:react-${IMAGE_TAG}" -f Dockerfile.react .

if [ "${PUSH_IMAGES:-false}" = "true" ]; then
  docker push "${IMAGE_REPOSITORY}:mongo-${IMAGE_TAG}"
  docker push "${IMAGE_REPOSITORY}:express-${IMAGE_TAG}"
  docker push "${IMAGE_REPOSITORY}:react-${IMAGE_TAG}"
fi