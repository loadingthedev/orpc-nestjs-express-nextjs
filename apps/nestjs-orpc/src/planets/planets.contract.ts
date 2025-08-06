import { populateContractRouterPaths } from '@orpc/nest';
import {
  createPlanetContract,
  findPlanetContract,
  listPlanetContract,
} from '@repo/contracts';

export type { Planet } from '@repo/contracts';

export const contract = populateContractRouterPaths({
  planet: {
    list: listPlanetContract,
    find: findPlanetContract,
    create: createPlanetContract,
  },
});
