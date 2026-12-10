# project-setup

Full-stack starter: Spring Boot backend, React frontend and Docker Compose services.

## Tech stack

- Java 21, Spring Boot 3.5
- React 18, TypeScript
- PostgreSQL 16, Redis 7, RabbitMQ 3.13 (Docker Compose)

## Prerequisites

- JDK 21
- Node.js and npm
- Docker Desktop (running)

## Run locally

```bash
git clone https://github.com/kartikshevatre/project-setup.git
cd project-setup
```

1. Start the services:

   ```bash
   docker compose up -d
   docker compose ps
   ```

2. Start the backend (Windows: `.\mvnw spring-boot:run`):

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

3. In a second terminal, from the project folder, start the frontend:

   ```bash
   cd frontend
   npm install
   npm start
   ```

## URLs and ports

| Service | Address |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8081 |
| Backend health | http://localhost:8081/actuator/health |
| PostgreSQL | localhost:5433 |
| Redis | localhost:6379 |
| RabbitMQ | localhost:5672 |
| RabbitMQ dashboard | http://localhost:15672 (guest / guest) |

The credentials in this project are for local development only.

## Stop

```bash
docker compose down
```
