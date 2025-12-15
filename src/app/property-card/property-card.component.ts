import { Component, Input } from '@angular/core';

export interface PropertyCardData {
  id: number;
  image: string;
  title: string;
  price: string;
  location: string;
}

@Component({
  selector: 'app-property-card',
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.css']
})
export class PropertyCardComponent {
  @Input() data!: PropertyCardData;
}