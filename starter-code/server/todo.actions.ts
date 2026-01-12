"use server";

import { createClient } from "@/lib/supabase/server";

export async function getTodos() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.log("Error fetching todos:", error);
    return [];
  }

  return data;
}

export async function createTodo(formData: any) {
  const supabase = await createClient();

  const title = formData.get("title");
  const description = formData.get("description");

  const { data, error } = await supabase
    .from("todos")
    .insert({ title, description, completed: false })
    .select()
    .single();

  if (error) {
    console.log("Error creating todo:", error);
    return { success: false };
  }

  return { success: true, data };
}

export async function toggleTodo(id: string, completed: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("todos")
    .update({ completed })
    .eq("id", id);

  if (error) {
    console.log("Error updating todo:", error);
    return { success: false };
  }

  return { success: true };
}

export async function deleteTodo(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("todos")
    .delete()
    .eq("id", id);

  if (error) {
    console.log("Error deleting todo:", error);
    return { success: false };
  }

  return { success: true };
}
