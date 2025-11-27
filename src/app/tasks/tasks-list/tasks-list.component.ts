import { Component, computed, inject, signal } from '@angular/core';

import { TASK_STATUS_OPTIONS, TaskStatusOptionsProvider } from '../task.model';
import { TasksServiceToken } from '../../app.module';

@Component({
  selector: 'app-tasks-list',
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  providers: [TaskStatusOptionsProvider],
})
export class TasksListComponent {
  private tasksService = inject(TasksServiceToken);
  public taskStatusOptions = inject(TASK_STATUS_OPTIONS);
  selectedFilter = signal<string>('all');
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.tasksService
          .getTasks()
          .filter((task) => task.status === 'OPEN');
      case 'in-progress':
        return this.tasksService
          .getTasks()
          .filter((task) => task.status === 'IN_PROGRESS');
      case 'done':
        return this.tasksService
          .getTasks()
          .filter((task) => task.status === 'DONE');
      default:
        return this.tasksService.getTasks();
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
