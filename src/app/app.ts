import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Content } from './Components/content/content';
import { TaskFormComponent } from "./Components/task-form-component/task-form-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Content, TaskFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ExamenP1');
}
