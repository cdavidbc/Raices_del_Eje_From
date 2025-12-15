import { Component } from '@angular/core';

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.css']
})
export class SimulatorComponent {
  // Form state
  propertyType: string = '';
  department: string = '';
  municipality: string = '';
  address: string = '';
  material: string = '';
  otherMaterial: string = '';
  rooms: number | null = null;
  bathrooms: number | null = null;
  privateBathrooms: number | null = null;
  kitchenType: string = '';
  conjuntoCerrado: string = '';
  vigilancia: string = '';
  estrato: number | null = null;
  zones: { piscina: boolean; turco: boolean; juegos: boolean } = { piscina: false, turco: false, juegos: false };
  etapaConstruccion: string = '';
  description: string = '';
  age: number | null = null;
  photos: File[] = [];

  // Options
  propertyTypes: string[] = ['Apartamento', 'Casa', 'Lote', 'Finca', 'Chalet', 'Otro'];
  departments: string[] = ['Quindío', 'Risaralda', 'Caldas', 'Antioquia', 'Norte del Valle'];
  municipalitiesByDepartment: { [key: string]: string[] } = {
    'Quindío': ['Armenia', 'Calarcá', 'Montenegro'],
    'Risaralda': ['Pereira', 'Dosquebradas', 'La Virginia'],
    'Caldas': ['Manizales', 'Villamaría', 'Chinchiná'],
    'Antioquia': ['Medellín', 'Envigado', 'Itagüí'],
    'Norte del Valle': ['Cartago', 'Obando', 'Alcalá']
  };
  materialTypes: string[] = ['Construcción tradicional', 'Muro de concreto', 'Construcción liviana', 'Otro'];
  kitchenTypes: string[] = ['Integral', 'Sencilla', 'Americana', 'Otro'];
  etapas: string[] = ['Obra gris', 'Obra blanca', 'Obra blanca sin terminar'];

  // Result
  result: string | null = null;
  premium: boolean = false; // Change to true to simulate premium user

  get municipalities(): string[] {
    return this.municipalitiesByDepartment[this.department] || [];
  }

  onPhotoChange(event: any): void {
    this.photos = Array.from(event.target.files);
  }

  calculate(): void {
    // Simple dummy calculation: base value + random variation
    const base = 300000000; // 300 million COP
    const variation = Math.floor(Math.random() * 200000000);
    const value = base + variation;
    this.result = value.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  }
}