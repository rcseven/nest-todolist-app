// This is a TypeScript interface - it defines the shape of our Todo object
// Interfaces are purely for TypeScript type checking - they don't exist in runtime JS

export interface Todo {
  id: string; // string type
  title: string; // required title
  description?: string; // ? means optional property
  completed: boolean; // true or false
  createdAt: Date; // Date object
}

// DTO = Data Transfer Object
// This defines what data we expect when CREATING a new todo
export interface CreateTodoDto {
  title: string;
  description?: string; // optional
}

// This defines what data we accept when UPDATING a todo
// Partial<T> is a TypeScript utility that makes all properties optional
export interface UpdateTodoDto {
  title?: string;
  description?: string;
  completed?: boolean;
}
