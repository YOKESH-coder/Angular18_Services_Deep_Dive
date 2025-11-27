import { InjectionToken, NgModule } from '@angular/core';

import { TasksComponent } from './tasks/tasks.component';
import { NewTaskComponent } from './tasks/new-task/new-task.component';
import { TasksListComponent } from './tasks/tasks-list/tasks-list.component';
import { BrowserModule } from '@angular/platform-browser';
import { TaskItemComponent } from './tasks/tasks-list/task-item/task-item.component';

import { TasksService } from './tasks/tasks.service';

import { TaskStatusOptionsProvider } from './tasks/task.model';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';

export const TasksServiceToken = new InjectionToken<TasksService>(
  'tasks-service-token'
);

@NgModule({
  declarations: [
    AppComponent,
    TasksComponent,
    NewTaskComponent,
    TasksListComponent,
    TaskItemComponent,
  ],
  imports: [BrowserModule, FormsModule],
  providers: [{ provide: TasksServiceToken, useClass: TasksService }],
  bootstrap: [AppComponent],
})
export class AppModule {}
