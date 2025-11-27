import { inject, Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from './task.model';
import { LoggingService } from '../logging.service';
import { Title } from '@angular/platform-browser';

// @Injectable({
//   providedIn: 'root',
// })
export class TasksService {
  private loggingService = inject(LoggingService);
  tasks = signal<Task[]>([]);

  getTasks = this.tasks.asReadonly();

  addTask(taskData: { title: string; description: string }) {
    const task: Task = {
      ...taskData,
      id: Math.random().toString(),
      status: 'OPEN',
    };

    this.tasks.update((oldTasks) => [...oldTasks, task]);
    this.loggingService.log('ADDED TASK WITH NAME ' + taskData.title);
  }

  updateTaskStatus(id: string, taskStatus: TaskStatus) {
    this.tasks.update((oldTasks) =>
      oldTasks.map((task) =>
        task.id === id ? { ...task, status: taskStatus } : task
      )
    );

    this.loggingService.log('UPDATED TASK WITH STATUS ' + taskStatus);
  }
}
