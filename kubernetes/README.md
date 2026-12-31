# Kubernetes Deployment

This folder contains the Kubernetes configuration files for the Student Task Management System.

## Files

- `deployment.yaml` – Deploys the application using two replicas.
- `service.yaml` – Exposes the application through a NodePort service.

## Deployment Instructions

Apply the deployment:

```bash
kubectl apply -f deployment.yaml
```

Apply the service:

```bash
kubectl apply -f service.yaml
```

## Verify Deployment

Check the pods:

```bash
kubectl get pods
```

Check the deployment:

```bash
kubectl get deployments
```

Check the service:

```bash
kubectl get services
```

## Local Testing

Access the application using port forwarding:

```bash
kubectl port-forward service/student-task-management-service 8888:80
```

Open `http://localhost:8888` in your browser.