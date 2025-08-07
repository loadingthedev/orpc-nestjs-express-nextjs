import { Controller } from '@nestjs/common';
import { Implement, implement } from '@orpc/nest';
import { contract, type Planet } from './contract/planets.contract';

@Controller()
export class PlanetsController {
  private readonly planets: Planet[] = [];
  constructor() {
    this.planets.push({
      id: 1,
      name: 'Earth',
      description: 'The third planet from the Sun',
    });
  }

  @Implement(contract.planet.list)
  list() {
    return implement(contract.planet.list).handler(() => {
      return this.planets;
    });
  }
}
