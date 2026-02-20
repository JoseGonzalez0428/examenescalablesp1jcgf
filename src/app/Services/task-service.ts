import { Injectable, signal } from '@angular/core';
import { Task } from '../Interfaces/task.interface';


@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _allTasks = signal<Task[]>([{
    title: 'Sample Task',
    priority: 'Medium',
    completed: false,
  },
  {
    title: 'Another Task',
    priority: 'High',
    completed: true,
  },
  {
    title: 'Low Priority Task',
    priority: 'Low',
    completed: false,
  },
  {
    title: 'Completed Task',
    priority: 'Medium',
    completed: true,
  },
  {
    title: 'Urgent Task',
    priority: 'High',
    completed: false,
  }
]);

  private _tasks = signal<Task[]>(this._allTasks());

  public tasks = this._tasks.asReadonly();

filterCompleted() {
    this._tasks.set(
      this._allTasks().filter(t => t.completed)
    );
  }

  filterPending() {
    this._tasks.set(
      this._allTasks().filter(t => !t.completed)
    );
  }

  showAll() {
    this._tasks.set(this._allTasks());
  }


  sortByPriority():void {
    const priorityOrder = {
      'High': 1,
      'Medium': 2,
      'Low': 3,
    };
    this._tasks.update(tasks => {
      return [...tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    });
  }

  sortByCompletion(): void {
    this._tasks.update(tasks => {
      return [...tasks].sort((a, b) => Number(a.completed) - Number(b.completed));
    });
  }

  addNewTask(newTask: Task): void {
    this._tasks.update(tasks => [...tasks, newTask]);
  }
}

