# Secure Task Management System

A production-ready Task Management application featuring a decoupled React frontend and an ASP.NET Core API backend, fully containerized using Docker Compose.

## Architecture & Security Highlights
- **BFF (Backend-for-Frontend) Pattern:** Authentication is securely handled using server-side, encrypted `HttpOnly`, `SameSite=Lax` cookie state management to completely neutralize XSS and CSRF attack vectors.
- **Monolithic Containerization:** Frontend and backend run inside isolated Docker network environments with zero external dependency drift.

## Tech Stack
- **Backend:** .NET Core, Entity Framework Core, SQLite
- **Frontend:** React, Axios Context Provider
- **Orchestration:** Docker, Docker Compose

## Quick Start / Deployment

Ensure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed on your machine.

1. Clone the repository:
   git clone [https://github.com/mihajlon-stack/TaskManagementSystem.git](https://github.com/mihajlon-stack/TaskManagementSystem.git)
   cd task-management-system
   
2. Boot the complete stack:

	docker-compose up --build

3. Access the applications:

	Frontend UI: http://localhost:3000
	Backend API Swagger/OpenAPI: http://localhost:5174/swagger

4. Demo Credentials:

	Username: admin
	Password: password123