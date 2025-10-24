// src/app/service/todo.service.ts
import { Injectable, signal, computed, effect } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSignal = signal<Todo[]>([
    { id: 1, name: 'Apprendre Signals', content: 'Lire docs et tuto', status: 'waiting' },
    { id: 2, name: 'TP Angular', content: 'Faire exercice 9', status: 'in progress' },
    { id: 3, name: 'Relire notes', content: 'Corrections et tests', status: 'done' }
  ]);

  // computed lists (appel: todoService.waiting() )
  waiting = computed(() => this.todosSignal().filter(t => t.status === 'waiting'));
  inProgress = computed(() => this.todosSignal().filter(t => t.status === 'in progress'));
  done = computed(() => this.todosSignal().filter(t => t.status === 'done'));

  constructor() {
    // restore from localStorage if present (safe normalization)
    const raw = localStorage.getItem('todos');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const normalized = parsed.map((t: any, idx: number) => ({
            id: typeof t.id === 'number' ? t.id : idx + 1,
            name: typeof t.name === 'string' ? t.name : (t?.name ?? 'Untitled'),
            content: typeof t.content === 'string' ? t.content : '',
            status: (t?.status === 'waiting' || t?.status === 'in progress' || t?.status === 'done') ? t.status : 'waiting'
          })) as Todo[];
          this.todosSignal.set(normalized);
        }
      } catch (e) {
        console.warn('Failed to parse todos from storage', e);
      }
    }

    // persist automatically
    effect(() => {
      localStorage.setItem('todos', JSON.stringify(this.todosSignal()));
    });
  }

  private nextId(): number {
    const arr = this.todosSignal();
    return arr.length === 0 ? 1 : Math.max(...arr.map(t => t.id)) + 1;
  }

  // Add by name + content (clean API)
  add(name: string, content: string) {
    const todo: Todo = {
      id: this.nextId(),
      name: name || 'Untitled',
      content: content || '',
      status: 'waiting'
    };
    this.todosSignal.update(list => [...list, todo]);
  }

  // Compatibility helper if some code still passes a simple object like new Todo()
  addFromObject(obj: any) {
    const name = obj?.name ?? obj?.title ?? 'Untitled';
    const content = obj?.content ?? '';
    this.add(name, content);
  }

  setStatus(id: number, status: TodoStatus) {
    this.todosSignal.update(list => list.map(t => t.id === id ? { ...t, status } : t));
  }

  remove(id: number) {
    this.todosSignal.update(list => list.filter(t => t.id !== id));
  }

  // expose the raw signal for debugging if needed
  getAll() {
    return this.todosSignal;
  }
}
