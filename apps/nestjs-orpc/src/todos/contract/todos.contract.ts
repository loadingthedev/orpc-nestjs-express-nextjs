import { populateContractRouterPaths } from '@orpc/nest';
import {
  createTodoContract,
  deleteTodoContract,
  findTodoContract,
  listTodoContract,
  toggleTodoContract,
} from '@repo/contracts/todo';

export type { Todo } from '@repo/contracts/todo';

export const contract = populateContractRouterPaths({
  todo: {
    getAll: listTodoContract,
    getById: findTodoContract,
    create: createTodoContract,
    toggle: toggleTodoContract,
    delete: deleteTodoContract,
  },
});
