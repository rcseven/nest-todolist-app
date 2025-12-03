import { Module } from '@nestjs/common';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';

// @Module decorator defines a module
// Modules organize your application into features
@Module({
  controllers: [TodoController], // Controllers handle HTTP requests
  providers: [TodoService], // Providers are services that can be injected
  exports: [TodoService], // Export if other modules need this service
})
export class TodoModule {}
