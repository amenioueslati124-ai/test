import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { Task } from '../models/Task.module';
import { addTask, deleteTask, toggleTask } from '../store/tasks/task.action';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {

  title = '';
  description = '';
  priority = 1;
  dueDate = '';

  tasks$: Observable<Task[]>;

  constructor(
    private store: Store,
    private router: Router
  ) {
    this.tasks$ = this.store.select(selectAllTasks);
  }

  addTask(): void {
    if (!this.title || !this.description || !this.dueDate) return;

    const task: Task = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      priority: this.priority,
      dueDate: this.dueDate,
      completed: false
    };

    this.store.dispatch(addTask({ task }));

    this.title = '';
    this.description = '';
    this.priority = 1;
    this.dueDate = '';
  }

  toggleTask(id: number): void {
    this.store.dispatch(toggleTask({ id }));
  }

  deleteTask(id: number): void {
    this.store.dispatch(deleteTask({ id }));
  }

  logout(): void {
    localStorage.removeItem('userEmail');
    this.router.navigateByUrl('/login');
  }
}
function selectAllTasks(state: object): Task[] {
  throw new Error('Function not implemented.');
}

