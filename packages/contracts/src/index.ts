import { oc } from '@orpc/contract';

import {
  createPlanetContract,
  findPlanetContract,
  listPlanetContract,
} from './planet';
import {
  createTodoContract,
  deleteTodoContract,
  findTodoContract,
  listTodoContract,
  toggleTodoContract,
} from './todo';

export const router = oc.router({
  planet: {
    list: listPlanetContract,
    find: findPlanetContract,
    create: createPlanetContract,
  },
  todo: {
    getAll: listTodoContract,
    getById: findTodoContract,
    create: createTodoContract,
    toggle: toggleTodoContract,
    delete: deleteTodoContract,
  },
});
