import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import type { CreateTodoDto, UpdateTodoDto } from './todo.interface';

// @Controller('todos') means all routes in this controller start with /todos
// Like app.use('/todos', router) in Express
@Controller('todos')
export class TodoController {
  // Dependency Injection: NestJS automatically creates and passes TodoService
  // 'private readonly' creates a class property automatically
  constructor(private readonly todoService: TodoService) {}

  // @Get() handles GET /todos
  // No parameter = root of this controller (/todos)
  @Get()
  findAll() {
    return this.todoService.findAll();
  }

  // @Get(':id') handles GET /todos/:id
  // :id is a route parameter (like Express)
  // @Param('id') extracts the id from the URL
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todoService.findOne(id);
  }

  // @Post() handles POST /todos
  // @Body() extracts the request body
  // createTodoDto: CreateTodoDto - parameter with type annotation
  @Post()
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(createTodoDto);
  }

  // @Patch(':id') handles PATCH /todos/:id
  // PATCH is for partial updates (PUT would be for full replacement)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todoService.update(id, updateTodoDto);
  }

  // @Delete(':id') handles DELETE /todos/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    this.todoService.remove(id);
    // Return a success message
    return { message: 'Todo deleted successfully' };
  }
}
