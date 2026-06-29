import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Navbar, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('birthday-cake');
}
