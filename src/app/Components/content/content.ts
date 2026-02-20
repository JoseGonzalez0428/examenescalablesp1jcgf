import { Component,signal,inject } from '@angular/core';
import { TaskControlsComponent } from "../task-controls-component/task-controls-component";
import { TaskCardComponent } from "../task-card-component/task-card-component";
import { TaskService } from '../../Services/task-service';

@Component({
  selector: 'app-content',
  imports: [ TaskControlsComponent, TaskCardComponent],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
  taskService = inject(TaskService);

  tasks = this.taskService.tasks;

  sortByCompletion(): void {
    this.taskService.sortByCompletion();
  }

  sortByPriority(): void {
    this.taskService.sortByPriority();
  }

  filterCompleted(): void {
    this.taskService.filterCompleted();
  }

  filterPending(): void {
    this.taskService.filterPending();
  }

  showAllTasks(): void {
    this.taskService.showAll();
  }
}
