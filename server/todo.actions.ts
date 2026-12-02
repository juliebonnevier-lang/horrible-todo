"use server";

import { Todo } from "@/lib/types";

// In-memory store (resets on server restart)
let todos: Todo[] = [];

export async function getTodos() {
  return [...todos].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createTodo(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string | null;

  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title,
    description: description || null,
    completed: false,
    created_at: new Date().toISOString(),
  };

  todos.push(newTodo);

  return { success: true, data: newTodo };
}

export async function toggleTodo(id: string, completed: boolean) {
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return { success: false };
  }

  todo.completed = completed;
  return { success: true };
}

export async function deleteTodo(id: string) {
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return { success: false };
  }

  todos.splice(index, 1);
  return { success: true };
}
