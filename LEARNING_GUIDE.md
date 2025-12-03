# NestJS & TypeScript Learning Guide

This document summarizes what you've learned building this Todo app.

## Project Structure

```
src/
├── main.ts                  # Application entry point
├── app.module.ts            # Root module
├── app.controller.ts        # Root controller
├── app.service.ts           # Root service
└── todo/
    ├── todo.interface.ts    # TypeScript interfaces/types
    ├── todo.service.ts      # Business logic
    ├── todo.controller.ts   # HTTP request handlers
    └── todo.module.ts       # Todo feature module
```

## TypeScript Concepts You Learned

### 1. Type Annotations
```typescript
function findAll(): Todo[]  // Specifies return type
findOne(id: string): Todo   // Parameter type and return type
```

### 2. Interfaces
```typescript
interface Todo {
  id: string;
  title: string;
  description?: string;  // Optional property (?)
  completed: boolean;
  createdAt: Date;
}
```

### 3. Import Types
```typescript
import type { Todo } from './todo.interface';  // Type-only import
```

### 4. Access Modifiers
```typescript
private todos: Todo[] = [];              // Only accessible in this class
constructor(private readonly service) {} // Creates property automatically
```

### 5. Utility Types
```typescript
Partial<Todo>  // Makes all properties optional
```

## NestJS Concepts You Learned

### 1. Decorators

**Module Decorator** - Organizes your application
```typescript
@Module({
  imports: [],      // Other modules this needs
  controllers: [],  // HTTP request handlers
  providers: [],    // Services (dependency injection)
  exports: []       // What other modules can use
})
```

**Controller Decorators** - Handle HTTP requests
```typescript
@Controller('todos')  // Base path: /todos
@Get()               // GET /todos
@Get(':id')          // GET /todos/:id
@Post()              // POST /todos
@Patch(':id')        // PATCH /todos/:id
@Delete(':id')       // DELETE /todos/:id
```

**Parameter Decorators** - Extract request data
```typescript
@Param('id')         // Get route parameter
@Body()              // Get request body
@Query()             // Get query parameters
```

**Service Decorator**
```typescript
@Injectable()  // Makes class available for dependency injection
```

### 2. Dependency Injection

NestJS automatically creates and injects dependencies:

```typescript
// TodoController automatically gets TodoService
constructor(private readonly todoService: TodoService) {}
```

### 3. Exception Handling

NestJS automatically converts exceptions to HTTP responses:

```typescript
throw new NotFoundException('Todo not found');
// Becomes: HTTP 404 with JSON error message
```

## API Endpoints You Built

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /todos | Get all todos |
| GET | /todos/:id | Get single todo |
| POST | /todos | Create new todo |
| PATCH | /todos/:id | Update todo |
| DELETE | /todos/:id | Delete todo |

## Testing Your API

### Get all todos
```bash
curl http://localhost:3000/todos
```

### Create a todo
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "My Todo", "description": "Description here"}'
```

### Update a todo
```bash
curl -X PATCH http://localhost:3000/todos/[ID] \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a todo
```bash
curl -X DELETE http://localhost:3000/todos/[ID]
```

## Key Differences: Express vs NestJS

### Express (What you know)
```javascript
app.get('/todos', (req, res) => {
  const todos = getTodos();
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todo = createTodo(req.body);
  res.json(todo);
});
```

### NestJS (What you just learned)
```typescript
@Controller('todos')
class TodoController {
  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: CreateTodoDto) {
    return this.service.create(dto);
  }
}
```

**NestJS Benefits:**
- Organized into modules (better for large apps)
- Dependency injection (easier testing)
- TypeScript first (type safety)
- Decorators (cleaner code)
- Built-in exception handling
- Automatic validation (with pipes)

## Next Steps to Learn

1. **Validation** - Use `class-validator` to validate DTOs
2. **Database** - Connect to real database (TypeORM, Prisma)
3. **Authentication** - Add JWT auth with Passport
4. **Testing** - Write unit tests with Jest
5. **Pipes** - Transform and validate data
6. **Guards** - Protect routes
7. **Interceptors** - Transform responses
8. **Middleware** - Like Express middleware

## Common NestJS Commands

```bash
npm run start:dev   # Start in watch mode (auto-reload)
npm run start       # Start in normal mode
npm run build       # Build for production
npm run test        # Run tests
npm run lint        # Check code style
```

## Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook)
- Your code in this project - read it again!

## Remember

- Interfaces define data shapes (compile-time only)
- Decorators add metadata to classes/methods
- Services contain business logic
- Controllers handle HTTP requests
- Modules organize features
- Dependency injection makes testing easier

Happy coding!
