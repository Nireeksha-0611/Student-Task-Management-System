Docker Configuration – Student Task Management System

1. Introduction

This folder contains the Docker configuration used to containerize the Student Task Management System.

Docker allows the application to run consistently across different environments.

2. Technologies Used

- Docker
- Docker Desktop
- Nginx Alpine

3. Files Included

- "Dockerfile" – Defines the Docker image configuration.
- ".dockerignore" – Excludes unnecessary files from the Docker build context.
- "README.md" – Provides Docker setup and execution instructions.

4. Docker Implementation

The application is served using the Nginx Alpine image.

The Dockerfile:

- Uses "nginx:alpine" as the base image.
- Copies the application files into the Nginx web directory.
- Exposes port 80.
- Starts the Nginx web server.

5. Build the Docker Image

Run this command from the project root directory:

docker build -t student-task-management -f docker/Dockerfile .

6. Run the Docker Container

docker run -d -p 8080:80 --name student-task-app student-task-management

If the container already exists, start it using:

docker start student-task-app

7. Access the Application

Open the browser and visit:

http://localhost:8080

8. Verify the Container

docker ps

9. Stop the Container

docker stop student-task-app

10. Individual Contribution

Contribution: Docker Configuration

Implemented Docker containerization for the Student Task Management System using Nginx Alpine, created the Dockerfile and .dockerignore, built the Docker image, and tested the application successfully in a running container.