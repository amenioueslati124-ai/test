import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id?: number;
  title: string;
  description: string;
  priority: number;
  due_date: string;
  completed?: boolean;
  user_email?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  /* ===================== AUTH (MOCK) ===================== */

  login(email: string) {
    localStorage.setItem('userEmail', email);
  }

  logout() {
    localStorage.removeItem('userEmail');
  }

  getUserEmail(): string | null {
    return localStorage.getItem('userEmail');
  }

  /* ===================== TASKS API ===================== */

  getTasks(): Observable<Task[]> {
    const email = this.getUserEmail();
    return this.http.get<Task[]>(`${this.apiUrl}/tasks?user_email=${email}`);
  }

  addTask(task: Task): Observable<Task> {
    task.user_email = this.getUserEmail()!;
    return this.http.post<Task>(`${this.apiUrl}/tasks`, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/tasks/${id}`, task);
  }

  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/tasks/${id}`);
  }

  toggleTask(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/tasks/${id}/toggle`, {});
  }
}
