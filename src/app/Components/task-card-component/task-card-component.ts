import { Component,input,signal } from '@angular/core';
import { Task } from '../../Interfaces/task.interface';

@Component({
  selector: 'app-task-card-component',
  imports: [],
  templateUrl: './task-card-component.html',
  styleUrl: './task-card-component.css',
})
export class TaskCardComponent {
  task= input.required<Task>();
}
