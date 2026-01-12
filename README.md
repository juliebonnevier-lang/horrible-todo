# The Most Horrible Todo App Possible

A todo application built with Next.js, TypeScript, and Supabase.

## Tech Stack

- **Next.js 14** - App Router with Server Actions
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Styling
- **Supabase** - Database and backend

## Project Structure

```
├── server/
│   └── todo.actions.ts       # Server actions for CRUD operations
├── components/
│   └── todo-list.tsx         # Main frontend component
├── lib/
│   └── types.ts              # Type definitions
└── supabase/
    └── schemas/
        └── todos.sql         # Database schema
```

## Getting Started

1. Clone the repository
2. Install dependencies: `bun install`
3. Run the development server: `bun dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Features

- Create, read, update, and delete todos
- Mark todos as complete
- Server-side data mutations with Next.js Server Actions
