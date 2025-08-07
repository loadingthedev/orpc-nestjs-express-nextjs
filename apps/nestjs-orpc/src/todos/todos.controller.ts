/** biome-ignore-all lint/style/noParameterProperties: false positive */
import { Controller } from '@nestjs/common';
import { Implement, implement, ORPCError } from '@orpc/nest';
import { contract } from './contract/todos.contract';
// biome-ignore lint/style/useImportType: false positive
import { TodosService } from './todos.service';

@Controller()
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Implement(contract.todo.getAll)
  listTodos() {
    return implement(contract.todo.getAll).handler(async () => {
      return await this.todosService.listTodos();
    });
  }

  @Implement(contract.todo.getById)
  findTodo() {
    return implement(contract.todo.getById).handler(async ({ input }) => {
      const todo = await this.todosService.findTodo(input.id);
      if (!todo) {
        throw new ORPCError('NOT_FOUND', {
          message: 'Todo not found',
        });
      }
      return todo;
    });
  }

  @Implement(contract.todo.create)
  createTodo() {
    return implement(contract.todo.create).handler(async ({ input }) => {
      return await this.todosService.createTodo(input.text);
    });
  }

  @Implement(contract.todo.toggle)
  toggleTodo() {
    return implement(contract.todo.toggle).handler(async ({ input }) => {
      return await this.todosService.toggleTodo(input.id, input.completed);
    });
  }

  @Implement(contract.todo.delete)
  deleteTodo() {
    return implement(contract.todo.delete).handler(async ({ input }) => {
      return await this.todosService.deleteTodo(input.id);
    });
  }
}
