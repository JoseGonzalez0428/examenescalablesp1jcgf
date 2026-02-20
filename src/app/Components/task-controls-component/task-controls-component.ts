import { Component,output } from '@angular/core';

@Component({
  selector: 'app-task-controls-component',
  imports: [],
  templateUrl: './task-controls-component.html',
  styleUrl: './task-controls-component.css',
})
export class TaskControlsComponent {
  sortByComplete = output<void>();
  sortByPriority = output<void>();

  onButtonClick(): void {
    this.sortByComplete.emit();
    console.log("Evento en el hijo");
  }

  showCompleted = output<void>();
  showPending = output<void>();
  showAll = output<void>();
}
