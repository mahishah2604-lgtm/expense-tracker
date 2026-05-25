# Aesthetic Expense Tracker

A full-stack expense tracker with a soft finance-journal UI, React + Vite frontend, and Express + MongoDB backend.

## Run Locally

```bash
npm run install:all
cp backend/.env.example backend/.env
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:5001`.

## Backend Environment

Set these in `backend/.env`:

```bash
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/aesthetic_expense_tracker
JWT_SECRET=replace-with-a-long-secret
CLIENT_URL=http://localhost:5173
```
