# Kubernetes Beginner Demo with Minikube (Node.js)

This is a minimal Node.js HTTP server packaged in a Docker image and deployed to Kubernetes using Minikube.

It exposes a `/healthz` endpoint for probes and returns environment info (pod, node, namespace) at `/`.

## Prerequisites

- Docker installed and running
- Minikube installed
- kubectl installed

## Files

- `index.js` — simple Node.js HTTP server
- `Dockerfile` — container image build instructions
- `.dockerignore` — excludes unnecessary files from the image
- `k8s/deployment.yaml` — Deployment and Service manifests (Service is NodePort on 30080)

## Quick Start

1) Start Minikube

```
minikube start
```

2) Use Minikube's Docker daemon so the image is available to the cluster

```
minikube docker-env
# On PowerShell:
# & minikube -p minikube docker-env --shell powershell | Invoke-Expression
# On bash (WSL/Git Bash):
# eval $(minikube -p minikube docker-env)
```

3) Build the image locally

```
docker build -t kubernetes-demo:latest .
```

4) Deploy to Kubernetes

```
kubectl apply -f k8s/deployment.yaml
```

5) Wait for the pod to be ready

```
kubectl get pods -w 
```

6) Access the service

- Using NodePort (default 30080):

```
minikube ip
# Suppose IP is 192.168.49.2
curl http://192.168.49.2:30080/
```

- Or use `minikube service` command to open in a browser:

```
minikube service kubernetes-demo
```

7) Inspect logs

```
kubectl logs -l app=kubernetes-demo -f
```

8) Clean up

```
kubectl delete -f k8s/deployment.yaml
```

## Customize

- Change container port or replicas in `k8s/deployment.yaml`.
- Add environment variables or ConfigMaps/Secrets as needed.
- Update the Node.js app logic in `index.js`.

## Troubleshooting

- If the Service doesn’t respond, verify the pod is running and the NodePort is open:

```
kubectl get pods,svc
kubectl describe svc kubernetes-demo
kubectl describe deploy kubernetes-demo
```

- If the image can’t be pulled, ensure you built the image with Minikube’s Docker daemon (step 2) or push to a registry and update the image reference in the Deployment.
