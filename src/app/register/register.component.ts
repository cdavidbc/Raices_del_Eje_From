import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  step = 0;
  userType: 'colaborador' | 'usuario' | '' = '';
  role: string = '';

  // Personal data
  names: string = '';
  lastNames: string = '';
  birthDate: string = '';
  nickname: string = '';

  // Login data
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  nextStep(): void {
    // Basic validation can be added here
    this.step++;
  }

  prevStep(): void {
    if (this.step > 0) {
      this.step--;
    }
  }

  finish(): void {
    this.step++;
    // In a real system, you would send the data to the backend and handle verification
  }
}