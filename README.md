# Full Stack To-Do List

A simple full-stack To-Do List application built with Next.js and MongoDB.

## Purpose

The main purpose of this project was to get comfortable connecting the frontend and backend in Next.js.

Rather than focusing on UI/UX, I focused on understanding how frontend components communicate with API routes, how data is processed, and how MongoDB interacts with the application.

## Tech Stack

- Next.js
- React
- MongoDB
- Mongoose
- Tailwind CSS

## Features

- Create tasks
- View all tasks
- Update existing tasks
- Delete tasks
- Store tasks in MongoDB

## What I Learned

- Creating API routes using Next.js Route Handlers.
- Handling GET, POST, PUT, and DELETE requests.
- Connecting frontend components with backend API routes.
- Sending and receiving data using `fetch()`.
- Performing CRUD operations with MongoDB and Mongoose.
- Managing application state using React hooks.
- Handling API responses and errors.

## Project Structure

```text
app/
├── api/
│   └── tasks/
│       ├── route.js
│       └── [id]/
│           └── route.js
├── page.jsx
└── ...

components/
lib/
models/
```

## Note

This is a learning project. The primary focus was full-stack integration with Next.js, not UI/UX design or production-level features.