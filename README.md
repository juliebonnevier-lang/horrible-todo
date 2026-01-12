# Creative Technologist Case: Todo Application

**Duration: 1 hour**

## Overview

You have been given a working to-do application built with Next.js, TypeScript, and Supabase. The code works, but it has several architectural issues that you should identify and improve.

This case is designed to evaluate how you think about code architecture, not just whether you can make something work. We want to see your approach to data fetching, state management, validation, and type safety.

## Time Structure

| Time   | Activity                                              |
|--------|-------------------------------------------------------|
| 10 min | Code review and discussion: What issues do you see?   |
| 45 min | Refactoring: Improve the architecture                 |
| 5 min  | Wrap-up: What would you do with more time?            |

## Project Structure

You will be working with these files:

```
starter-code/
├── server/
│   └── todo.actions.ts       # Server actions for CRUD operations
├── components/
│   └── todo-list.tsx         # Main frontend component
├── lib/
│   └── types.ts              # Type definitions
└── supabase/
    └── schemas/
        └── todos.sql         # Database schema (for reference)
```

## Your Task

1. **Review the code** across all layers (server actions, frontend component, types)
2. **Identify architectural issues** and discuss your observations
3. **Refactor** to demonstrate better architecture
4. **Explain your changes** and trade-offs as you go

## What We Are Looking For

We are not expecting you to finish everything. We want to see how you think about:

- Data fetching patterns
- Data validation
- Type safety
- Server actions
- Error handling
- User experience

## Getting Started

1. Fork this repository
2. Review the starter code in the `starter-code/` directory
3. Make your improvements
4. Be prepared to discuss your changes

## Note

The Supabase client setup (`@/lib/supabase/server`) is assumed to be configured. Focus on the architectural patterns rather than the infrastructure setup.
