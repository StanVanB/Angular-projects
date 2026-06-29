import { Component, signal } from '@angular/core';

interface Product {
  id: number;
  type: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stationary-app');

  productsList: Product[] = [
    { id: 1, type: 'Notebook' },
    { id: 2, type: 'Pen' },
    { id: 3, type: 'Pencil' }
  ];
}
