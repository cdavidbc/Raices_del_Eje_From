import { Component } from '@angular/core';

@Component({
  selector: 'app-help-center',
  templateUrl: './help-center.component.html',
  styleUrls: ['./help-center.component.css']
})
export class HelpCenterComponent {
  openChat(): void {
    alert('Esta función conectará con un agente de IA en futuras versiones.');
  }
}