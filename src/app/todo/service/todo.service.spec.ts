// src/app/service/todo.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoService);
    // reset localStorage to avoid interference
    localStorage.removeItem('todos');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a todo', () => {
    const before = service.getAll().length;
    service.add('t1','c1');
    expect(service.getAll().length).toBeGreaterThanOrEqual(before + 1);
  });
});
