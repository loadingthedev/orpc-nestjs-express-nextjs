import { Module } from '@nestjs/common';
import { ORPCModule, type ORPCModuleConfig, onError } from '@orpc/nest';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlanetsModule } from './planets/planets.module';
import { TodosModule } from './todos/todos.module';

const orpcModuleConfig: ORPCModuleConfig = {
  interceptors: [
    onError((error) => {
      // biome-ignore lint/suspicious/noConsole: console.error
      console.error(error);
    }),
  ],
  path: ['/api'],
  eventIteratorKeepAliveInterval: 5000, // 5 seconds
};

@Module({
  imports: [ORPCModule.forRoot(orpcModuleConfig), PlanetsModule, TodosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
