import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TestserviceService } from './testservice';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  firstname = '';
  lastname = '';
  displayName = '';

  constructor(private testService: TestserviceService) {}

  onSubmit(): void {
    this.displayName = this.testService.fullName(
      this.firstname,
      this.lastname
    );
  }
}