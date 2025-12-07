import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';

const STORAGE_KEY = 'NG_TODO_TASKS';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadFromStorage());
  public tasks$ = this.tasksSubject.asObservable();

  constructor() {}

  private get tasks(): Task[] {
    return this.tasksSubject.getValue();
  }

  private loadFromStorage(): Task[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    this.tasksSubject.next(tasks);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  addTask(task: Partial<Task>): Task {
    const newTask: Task = {
      id: this.generateId(),
      title: (task.title || '').trim(),
      description: task.description || '',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: undefined
    };
    const updated = [...this.tasks, newTask];
    this.saveToStorage(updated);
    return newTask;
  }

  getAll(): Task[] {
    return [...this.tasks];
  }

  getById(id: string): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  updateTask(id: string, changes: Partial<Task>): Task | undefined {
    const found = this.tasks.find(t => t.id === id);
    if (!found) return undefined;
    const updatedTask: Task = {
      ...found,
      ...changes,
      title: (changes.title ?? found.title).trim(),
      updatedAt: new Date().toISOString()
    };
    const updated = this.tasks.map(t => (t.id === id ? updatedTask : t));
    this.saveToStorage(updated);
    return updatedTask;
  }

  toggleCompleted(id: string): Task | undefined {
    const found = this.getById(id);
    if (!found) return undefined;
    return this.updateTask(id, { completed: !found.completed });
  }

  deleteTask(id: string): boolean {
    const exists = this.tasks.some(t => t.id === id);
    if (!exists) return false;
    const updated = this.tasks.filter(t => t.id !== id);
    this.saveToStorage(updated);
    return true;
  }

  clearAll() {
    this.saveToStorage([]);
  }
}
