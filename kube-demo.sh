#!/bin/bash
set -e

echo "Starting Minikube..."
minikube start

echo "Setting Docker environment..."
eval $(minikube -p minikube docker-env)

echo "Building Docker image..."
docker build -t kubernetes-demo:latest .

echo "Deploying to Kubernetes..."
kubectl apply -f k8s/deployment.yaml

echo "Waiting for pods..."
kubectl wait --for=condition=ready pod -l app=kubernetes-demo --timeout=60s

echo "Getting service URL..."
minikube service kubernetes-demo --url