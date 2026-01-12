// Mock Supabase client for development
// Replace with real Supabase client for production

type Todo = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
};

// In-memory store for development
let todos: Todo[] = [
  {
    id: "1",
    title: "Learn Next.js",
    description: "Complete the Next.js tutorial",
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Build a todo app",
    description: null,
    completed: true,
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

// Mock Supabase query builder
function createQueryBuilder(table: string) {
  let _data: Todo[] = [];
  let _error: Error | null = null;
  let _orderField: string = "created_at";
  let _orderAsc: boolean = false;
  let _filterField: string = "";
  let _filterValue: string = "";

  const builder = {
    select: (_columns: string = "*") => {
      _data = [...todos];
      return builder;
    },
    insert: (record: Partial<Todo>) => {
      const newTodo: Todo = {
        id: generateId(),
        title: record.title || "",
        description: record.description || null,
        completed: record.completed || false,
        created_at: new Date().toISOString(),
      };
      todos.unshift(newTodo);
      _data = [newTodo];
      return builder;
    },
    update: (record: Partial<Todo>) => {
      const index = todos.findIndex((t) => t.id === _filterValue);
      if (index !== -1) {
        todos[index] = { ...todos[index], ...record };
        _data = [todos[index]];
      }
      return builder;
    },
    delete: () => {
      todos = todos.filter((t) => t.id !== _filterValue);
      _data = [];
      return builder;
    },
    eq: (field: string, value: string) => {
      _filterField = field;
      _filterValue = value;
      return builder;
    },
    order: (field: string, options?: { ascending?: boolean }) => {
      _orderField = field;
      _orderAsc = options?.ascending ?? false;
      return builder;
    },
    single: () => {
      return { data: _data[0] || null, error: _error };
    },
    then: (resolve: (result: { data: Todo[]; error: Error | null }) => void) => {
      // Sort data
      _data.sort((a, b) => {
        const aVal = a[_orderField as keyof Todo];
        const bVal = b[_orderField as keyof Todo];
        if (aVal < bVal) return _orderAsc ? -1 : 1;
        if (aVal > bVal) return _orderAsc ? 1 : -1;
        return 0;
      });
      resolve({ data: _data, error: _error });
    },
  };

  return builder;
}

export async function createClient() {
  return {
    from: (table: string) => createQueryBuilder(table),
  };
}
