import { Component,inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../Services/task-service';
import { Task } from '../../Interfaces/task.interface';

@Component({
  selector: 'app-task-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-component.html',
  styleUrl: './task-form-component.css',
})
export class TaskFormComponent {
  taskService = inject(TaskService);

  priorityOptions: Task['priority'][] = ['Low', 'Medium', 'High'];

  taskForm = new FormGroup({
    title: new FormControl('', Validators.required),
    priority: new FormControl<Task['priority']>('Medium', Validators.required),
    completed: new FormControl(false),
  });

  submit(): void {
    const { title, priority, completed } = this.taskForm.value;
    if (this.taskForm.value.title==''){
     alert('Title is required');
    } 
    else if (this.taskForm.valid) 
    {
      const newTask: Task = {
        title: title!,
        priority: priority!,
        completed: completed!,
      }
      this.taskService.addNewTask(newTask);
      this.taskForm.reset({ title: '', priority: 'Medium', completed: false });
    }
  
  }
}
