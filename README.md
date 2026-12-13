# Connect – Real-Time Chat Application

A full-stack real-time chat application built with Next.js and Express.

## Features

- Credential-based sign-up and sign-in
- Real-time messaging with WebSockets
- Conversation creation and user search
- Persistent message and conversation history with MongoDB
- Live online/offline user status
- Responsive chat UI
- JWT-based API authentication
- Separate frontend and backend CI workflows

## Tech Stack

### Frontend

- Next.js 15
- React 19
- TypeScript
- NextAuth
- Redux Toolkit
- Material UI
- Tailwind CSS

### Backend

- Node.js
- Express
- TypeScript
- MongoDB and Mongoose
- WebSockets (`ws`)
- JSON Web Tokens

## Project Structure

```text
chat-app/
├── app-backend/       Express API and WebSocket server
├── app-frontend/      Next.js web application
├── .github/workflows/ Backend and frontend build workflows
├── package.json       Monorepo-style start scripts
└── README.md
```

## Requirements

- Node.js 26 or newer
- npm
- MongoDB, either local or hosted

## Environment Variables

Create `app-backend/.env`:

```env
PORT=5500
DB_URL=mongodb://127.0.0.1:27017/chat-app
JWT_SECRET=replace-with-a-long-random-secret
ENV=development
```

Create `app-frontend/.env.local`:

```env
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_LOCAL_BACKEND_BASE_URL=http://localhost:5500
NEXT_PUBLIC_PROD_BACKEND_BASE_URL=
```

Keep secrets out of source control and use separate values for development and production.

## Installation

Install dependencies in both applications:

```bash
npm ci --prefix app-backend
npm ci --prefix app-frontend
```

## Running Locally

Start the backend:

```bash
cd app-backend
npm run dev
```

The API and WebSocket server run at `http://localhost:5500` by default.

In another terminal, start the frontend:

```bash
cd app-frontend
npm run dev
```

Open `http://localhost:3000`.

To start the configured frontend and production-style backend processes from the repository root:

```bash
npm install
npm start
```

## Available Scripts

### Backend

```bash
npm run dev
npm run build
npm start
```

### Frontend

```bash
npm run dev
npm run build
npm start
npm run lint
```

## API Overview

| Area | Endpoint |
| --- | --- |
| Authentication | `POST /auth/sign-up` |
| Authentication | `POST /auth/sign-in` |
| Current user | `GET /user/profile` |
| User search | `GET /user` |
| Conversations | `GET /conversation/all` |
| Conversations | `POST /conversation/new` |
| Messages | `GET /messages/:conversationId` |
| Messages | `POST /messages/new` |

Protected routes require a JWT returned by the sign-in or sign-up endpoint.

## Real-time Messaging

The frontend opens a WebSocket connection through `SocketProvider` using the authenticated backend access token. The backend tracks active user connections and publishes chat-room joins, message delivery, disconnects, and online/offline status updates.
