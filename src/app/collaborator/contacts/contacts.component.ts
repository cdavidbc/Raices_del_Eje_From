import { Component } from '@angular/core';

interface Contact {
  id: number;
  name: string;
  email: string;
  group: string;
  selected?: boolean;
}

@Component({
  selector: 'app-contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.css']
})
export class ContactsComponent {
  contacts: Contact[] = [
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', group: 'Comprador' },
    { id: 2, name: 'María Gómez', email: 'maria@example.com', group: 'Inmobiliaria' },
    { id: 3, name: 'Carlos López', email: 'carlos@example.com', group: 'Avaluador' },
    { id: 4, name: 'Ana Rodríguez', email: 'ana@example.com', group: 'Arrendador' }
  ];

  groups: string[] = ['Todos', 'Comprador', 'Inmobiliaria', 'Constructora', 'Avaluador', 'Arrendador'];
  selectedGroup: string = 'Todos';

  get filteredContacts(): Contact[] {
    if (this.selectedGroup === 'Todos') {
      return this.contacts;
    }
    return this.contacts.filter(c => c.group === this.selectedGroup);
  }

  toggleSelect(contact: Contact): void {
    contact.selected = !contact.selected;
  }

  sendMail(): void {
    const recipients = this.contacts.filter(c => c.selected);
    if (recipients.length === 0) {
      alert('Selecciona al menos un contacto para enviar el correo.');
      return;
    }
    alert('Correo enviado a ' + recipients.map(r => r.name).join(', ') + ' (solo demostración).');
    // TODO: integrate email sending
  }
}