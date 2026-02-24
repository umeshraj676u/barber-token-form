# Barber Token Form - JWT Login System

This project now includes a complete **React + Node.js login system** using **JWT authentication**.

## Stack

- **Frontend:** React + Vite + React Router
- **Backend:** Node.js + Express
- **Auth:** JWT + bcrypt password hashing
- **Storage:** Local JSON file for users (`server/src/data/users.json`)

## Features

- User registration with validation
- Secure password hashing (`bcryptjs`)
- User login with JWT token generation
- Protected route (`/dashboard`) in React
- Token validation endpoint (`/api/auth/me`)
- Persistent login state in `localStorage`
- Logout support

## Project Structure

```txt
barber-token-form/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── src/
│   │   ├── data/
│   │   ├── middleware/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── package.json
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure backend environment:

```bash
cp server/.env.example server/.env
```

Update `server/.env` with a strong `JWT_SECRET`.

3. Start frontend + backend together:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)
- `GET /api/health`

## Production Build

```bash
npm run build
npm run start
```
