import { Component } from '@angular/core';

@Component({
  selector: 'app-pqr',
  templateUrl: './pqr.component.html',
  styleUrls: ['./pqr.component.css']
})
export class PqrComponent {
  step = 0;
  idType: string = '';
  idNumber: string = '';
  names: string = '';
  lastNames: string = '';
  contact: string = '';
  email: string = '';
  confirmEmail: string = '';
  pqrMessage: string = '';
  attachments: File[] = [];
  radicado: string | null = null;

  idTypes = ['Cédula', 'Extranjería', 'Pasaporte', 'Otro'];

  onNext(): void {
    this.step++;
  }
  onPrev(): void {
    if (this.step > 0) {
      this.step--;
    }
  }
  onFileChange(event: any): void {
    this.attachments = Array.from(event.target.files);
  }
  onRadicar(): void {
    // Generate radicado number (fake) and move to next step
    this.radicado = 'PQR' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    this.step++;
  }
}