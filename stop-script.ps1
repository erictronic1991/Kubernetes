## Stop Minikube and delete the cluster

$ErrorActionPreference = "Stop"
Write-Host "Stopping Minikube..."
minikube stop
Write-Host "Deleting Minikube cluster..."
minikube delete
Write-Host "Minikube stopped and deleted."

## End of stop-script.ps1