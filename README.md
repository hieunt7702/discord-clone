# Discord Clone Monorepo

A fullstack Discord clone built with AI-friendly architecture.

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Zustand, Socket.IO Client.
- **Backend:** Node.js, TypeScript, Express, MongoDB (Mongoose), Socket.IO.
- **Shared:** Common types and utils shared across FE and BE.

## Folder Structure

- `apps/backend`: Express server with Socket.IO and Mongoose models.
- `apps/frontend`: Vite-powered React application with Discord-like UI.
- `packages/shared-types`: TypeScript interfaces used by both apps.
- `packages/shared-utils`: Helper functions used by both apps.

## Features

- Real-time messaging with Socket.IO
- Discord-inspired UI layout
- Server and Channel management
- JWT Authentication
- Responsive design

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the backend:
   ```bash
   npm run dev:backend
   ```
3. Start the frontend:
   ```bash
   npm run dev:frontend
   ```
