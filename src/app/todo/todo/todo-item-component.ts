import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../model/todo';
import { TodoService } from '../service/todo.service';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-item-component.html',
  styleUrls: ['./todo-item-component.css']
})
export class TodoItemComponent {
  @Input() todo!: Todo;

  // 👇 rendre public pour l'utiliser dans le template
  constructor(public todoService: TodoService) {}

  // méthodes pratiques pour les boutons
  toInProgress() {
    this.todoService.setStatus(this.todo.id, 'in progress');
  }

  toDone() {
    this.todoService.setStatus(this.todo.id, 'done');
  }

  toWaiting() {
    this.todoService.setStatus(this.todo.id, 'waiting');
  }

  remove() {
    this.todoService.remove(this.todo.id);
  }
}
