import { populateContractRouterPaths } from '@orpc/nest';
import {
  createPlanetContract,
  findPlanetContract,
  listPlanetContract,
} from '@repo/contracts/planet';

export type { Planet } from '@repo/contracts/planet';

export const contract = populateContractRouterPaths({
  planet: {
    list: listPlanetContract,
    find: findPlanetContract,
    create: createPlanetContract,
  },
});
