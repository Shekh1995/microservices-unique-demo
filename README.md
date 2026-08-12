# Himanshu Microservices Platform

A custom, production-oriented microservices application built from scratch. It follows the same architectural principles as large service-based systems—API gateway, independent business services, shared infrastructure, and event-driven communication—without copying any public demo repository.

## Architecture

- Gateway: single entry point for the platform
- Auth Service: JWT-based identity and user login
- Catalog Service: product catalog and inventory data
- Order Service: order creation and tracking
- Notification Service: outbound event and notification handling
- PostgreSQL: transactional data store
- Redis: caching and lightweight shared state
- RabbitMQ: message routing and async communication

## Tech Stack

- Node.js + Express
- PostgreSQL
- Redis
- RabbitMQ
- Docker Compose
- Kubernetes manifests
- GitHub Actions CI

## Quick Start

### 1. Install dependencies

```bash
npm install --workspaces
```

### 2. Start the stack

```bash
docker compose up --build
```

### 3. Access services

- Gateway: http://localhost:8080
- Auth: http://localhost:3001
- Catalog: http://localhost:3002
- Order: http://localhost:3003
- Notification: http://localhost:3004
- RabbitMQ UI: http://localhost:15672
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Example API calls

```bash
curl http://localhost:8080/health
curl http://localhost:8080/api/auth/login -X POST -H "Content-Type: application/json" -d '{"email":"demo@example.com","password":"password123"}'
curl http://localhost:8080/api/catalog/products
curl http://localhost:8080/api/orders
curl -X POST http://localhost:8080/api/notifications/send -H "Content-Type: application/json" -d '{"message":"Order placed"}'
```

## Project layout

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── docker-compose.yml
├── Makefile
├── package.json
├── README.md
├── k8s/
│   ├── configmap.yaml
│   ├── deployment.yaml
│   └── service.yaml
├── services/
│   ├── gateway/
│   ├── auth/
│   ├── catalog/
│   ├── order/
│   └── notification/
└── .github/
```

## Notes

This repo is intentionally original. It provides a realistic starter architecture for an application that could evolve into a production system, with authentication, data services, caching, and message-based communication built in from the beginning.
