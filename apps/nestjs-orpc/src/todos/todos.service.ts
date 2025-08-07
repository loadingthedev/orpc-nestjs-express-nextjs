import { Injectable } from '@nestjs/common';
import type { Todo } from '@repo/contracts/todo';

@Injectable()
export class TodosService {
  private todos: Todo[] = [
    { id: 1, text: 'Learn NestJS', completed: false },
    { id: 2, text: 'Build a Todo App', completed: true },
  ];

  async listTodos(): Promise<Todo[]> {
    return await Promise.resolve(this.todos);
  }

  async findTodo(id: number): Promise<Todo | undefined> {
    return await Promise.resolve(this.todos.find((todo) => todo.id === id));
  }

  async createTodo(text: string): Promise<Todo> {
    const newTodo: Todo = { id: this.todos.length + 1, text, completed: false };
    this.todos.push(newTodo);
    return await Promise.resolve(newTodo);
  }

  async toggleTodo(
    id: number,
    completed: boolean
  ): Promise<{ success: boolean }> {
    const todo = await this.findTodo(id);
    if (todo) {
      todo.completed = completed;
      return await Promise.resolve({ success: true });
    }
    return await Promise.resolve({ success: false });
  }

  async deleteTodo(id: number): Promise<{ success: boolean }> {
    const initialLength = this.todos.length;
    this.todos = this.todos.filter((todo) => todo.id !== id);
    return await Promise.resolve({
      success: this.todos.length < initialLength,
    });
  }
}
