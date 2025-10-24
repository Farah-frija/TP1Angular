// src/app/todo/todo.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../service/todo.service';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
  newName = '';
  newContent = '';

  constructor(public todoService: TodoService) {}

  addTodo() {
    if (!this.newName.trim()) return;
    this.todoService.add(this.newName.trim(), this.newContent.trim());
    this.newName = '';
    this.newContent = '';
  }

  // helper for template
  setStatus(id: number, status: 'waiting'|'in progress'|'done') {
    this.todoService.setStatus(id, status);
  }

  remove(id: number) {
    this.todoService.remove(id);
  }
}
