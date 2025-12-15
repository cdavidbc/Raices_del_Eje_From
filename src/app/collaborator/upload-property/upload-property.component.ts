import { Component } from '@angular/core';

@Component({
  selector: 'app-upload-property',
  templateUrl: './upload-property.component.html',
  styleUrls: ['./upload-property.component.css']
})
export class UploadPropertyComponent {
  // Fields for property upload
  saleType: string = '';
  propertyType: string = '';
  address: string = '';
  coordinates: string = '';
  photoFiles: File[] = [];
  planFiles: File[] = [];
  videoUrl: string = '';
  tourUrl: string = '';
  reference: string = '';
  title: string = '';
  description: string = '';
  email: string = '';
  phone: string = '';
  areaPrivada: number | null = null;
  areaConstruida: number | null = null;
  rooms: number | null = null;
  bathrooms: number | null = null;
  halfBaths: number | null = null;
  levels: number | null = null;
  estrato: number | null = null;
  yearBuilt: number | null = null;
  adminFee: number | null = null;
  price: number | null = null;
  negotiable: boolean = false;

  propertyTypes: string[] = ['Casa', 'Chalet', 'Apartamento', 'Lote', 'Finca', 'Otro'];
  saleTypes: string[] = ['Venta', 'Renta'];

  onPhotoChange(event: any): void {
    this.photoFiles = Array.from(event.target.files);
  }
  onPlanChange(event: any): void {
    this.planFiles = Array.from(event.target.files);
  }
  submit(): void {
    alert('Propiedad registrada (solo demostración).');
    // TODO: send to backend
  }
}