# Mini Login System (Spring Boot + React)

A minimal full-stack login demo.

- Backend: Spring Boot (Java 17)
- Frontend: React + Vite (TypeScript)
- Dev proxy: Vite `/api` -> `http://localhost:8080`

## Project Structure

mini-login-system/

mini-login-backend/

mini-login-frontend/

## Requirements

- Java 17
- Node.js >= 20.19
- npm

## Run Backend

```bash
cd mini-login-backend
./mvnw spring-boot:run
```

Backend runs on:

- http://localhost:8080

Endpoints:

- GET /api/ping
- POST /api/login

## **Run Frontend**

cd mini-login-frontend
npm install
npm run dev

Frontend runs on:

- http://localhost:5173

## **Login Test**

Use the following credentials:

- username: admin
- password: 123456

Expected results:

- Correct credentials -> HTTP 200 and {"ok": true, "message": "Login Successful!"}
- Wrong credentials -> HTTP 401 and {"ok": false, "message": "Invalid username or password."}

## **Notes**

- During development, Vite proxies /api requests to the backend to avoid CORS issues.
- This project is intentionally minimal for learning and demonstration purposes.