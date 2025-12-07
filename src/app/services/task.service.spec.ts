import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
    service.clearAll();
  });

  it('should add a task', () => {
    const t = service.addTask({ title: 'Test task' });
    expect(t.id).toBeTruthy();
    expect(service.getAll().length).toBe(1);
  });

  it('should update a task', () => {
    const t = service.addTask({ title: 'Old title' });
    const updated = service.updateTask(t.id, { title: 'New title' });
    expect(updated?.title).toBe('New title');
  });

  it('should delete a task', () => {
    const t = service.addTask({ title: 'To delete' });
    const ok = service.deleteTask(t.id);
    expect(ok).toBeTrue();
    expect(service.getAll().length).toBe(0);
  });

  it('should toggle completed', () => {
    const t = service.addTask({ title: 'Toggle' });
    expect(t.completed).toBeFalse();
    const toggled = service.toggleCompleted(t.id);
    expect(toggled?.completed).toBeTrue();
  });
});
