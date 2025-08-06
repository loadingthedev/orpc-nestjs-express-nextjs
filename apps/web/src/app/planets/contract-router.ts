import { oc } from '@orpc/contract';
import {
  createPlanetContract,
  findPlanetContract,
  listPlanetContract,
} from '@repo/contracts';

export const router = oc.router({
  planet: {
    list: listPlanetContract,
    find: findPlanetContract,
    create: createPlanetContract,
  },
});
