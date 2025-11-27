import { Component } from '@angular/core';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  // providers: [TasksService], --NOT RECOMMENDED CAZ CREATE SEPARATE INSTANCE EVERY TIME.
})
export class TasksComponent {}
