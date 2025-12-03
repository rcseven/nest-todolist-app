import { Injectable, NotFoundException } from '@nestjs/common';
import type { Todo, CreateTodoDto, UpdateTodoDto } from './todo.interface';

// @Injectable() decorator makes this class available for dependency injection
// This means NestJS can automatically pass this service to controllers
@Injectable()
export class TodoService {
  // private means this property is only accessible inside this class
  // In a real app, this would be a database. For learning, we use an array.
  private todos: Todo[] = [];

  // Method to get all todos
  // Return type is Todo[] (array of Todo objects)
  findAll(): Todo[] {
    return this.todos;
  }

  // Method to get a single todo by ID
  // string parameter type, Todo return type
  findOne(id: string): Todo {
    const todo = this.todos.find((todo) => todo.id === id);

    // If not found, throw an exception
    // NestJS will automatically convert this to a 404 HTTP response
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    return todo;
  }

  // Method to create a new todo
  create(createTodoDto: CreateTodoDto): Todo {
    // Create a new todo object
    const newTodo: Todo = {
      id: Date.now().toString(), // Simple ID generation (use UUID in production)
      title: createTodoDto.title,
      description: createTodoDto.description || '', // Use empty string if undefined
      completed: false,
      createdAt: new Date(),
    };

    // Add to our array
    this.todos.push(newTodo);

    return newTodo;
  }

  // Method to update a todo
  update(id: string, updateTodoDto: UpdateTodoDto): Todo {
    const todo = this.findOne(id); // This will throw if not found

    // Object spread operator to merge properties
    // Only updates properties that are provided in updateTodoDto
    const updatedTodo = {
      ...todo, // Copy all existing properties
      ...updateTodoDto, // Overwrite with new values
    };

    // Find index and replace
    const index = this.todos.findIndex((t) => t.id === id);
    this.todos[index] = updatedTodo;

    return updatedTodo;
  }

  // Method to delete a todo
  // void means this method doesn't return anything
  remove(id: string): void {
    const index = this.todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    // Remove from array
    this.todos.splice(index, 1);
  }
}
