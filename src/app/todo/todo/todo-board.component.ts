// src/app/todo/todo-board.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../service/todo.service';
import { TodoItemComponent } from './todo-item-component';

@Component({
  selector: 'app-todo-board',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoItemComponent],
  templateUrl: './todo-board-component.html',
  styleUrls: ['./todo-board-component.css']
})
export class TodoBoardComponent {
  newName = '';
  newContent = '';

  constructor(public todoService: TodoService) {}

  addTodo() {
    const name = (this.newName || '').trim();
    const content = (this.newContent || '').trim();
    if (!name) return; // simple validation
    this.todoService.add(name, content);
    this.newName = '';
    this.newContent = '';
  }

  // debug helper (opens console)
  logAll() {
    console.log('All todos =', this.todoService.getAll()());
  }

  trackById(index: number, item: any) { return item.id; }
}
