import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  // Step 3: Change the title property to 'Angular'
  title = 'Angular';

  // Step 2: Add studentName property
  studentName = 'Alex'; 
}
