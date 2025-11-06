$ErrorActionPreference = "Stop"

Write-Host "Starting Minikube..."
minikube start

Write-Host "Setting Docker environment..."
& minikube -p minikube docker-env --shell powershell | Invoke-Expression

Write-Host "Building Docker image..."
docker build -t kubernetes-demo:latest .

Write-Host "Deploying to Kubernetes..."
kubectl apply -f k8s/deployment.yaml

Write-Host "Waiting for pods..."
kubectl wait --for=condition=ready pod -l app=kubernetes-demo --timeout=60s

Write-Host "Getting service URL..."
minikube service kubernetes-demo --url