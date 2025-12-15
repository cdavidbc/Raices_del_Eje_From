import { Component } from '@angular/core';
import { PropertyCardData } from '../property-card/property-card.component';

@Component({
  selector: 'app-explore',
  templateUrl: './explore.component.html',
  styleUrls: ['./explore.component.css']
})
export class ExploreComponent {
  /**
   * Example list of properties for demonstration. In a real application,
   * this list would be populated based on the search criteria entered by
   * the user via a service call.
   */
  properties: PropertyCardData[] = [
    {
      id: 1,
      image: 'assets/property1.png',
      title: 'Casa moderna en Armenia',
      price: '$480 000 000',
      location: 'Armenia, Quindío'
    },
    {
      id: 2,
      image: 'assets/property2.png',
      title: 'Confortable casa suburbana',
      price: '$350 000 000',
      location: 'Pereira, Risaralda'
    },
    {
      id: 3,
      image: 'assets/property3.png',
      title: 'Casa familiar con balcón',
      price: '$420 000 000',
      location: 'Manizales, Caldas'
    },
    {
      id: 4,
      image: 'assets/property1.png',
      title: 'Residencia de dos pisos',
      price: '$390 000 000',
      location: 'Medellín, Antioquia'
    },
    {
      id: 5,
      image: 'assets/property2.png',
      title: 'Casa en condominio verde',
      price: '$510 000 000',
      location: 'Armenia, Quindío'
    },
    {
      id: 6,
      image: 'assets/property3.png',
      title: 'Acogedor hogar familiar',
      price: '$310 000 000',
      location: 'Norte del Valle'
    },
    {
      id: 7,
      image: 'assets/property1.png',
      title: 'Chalet con jardín',
      price: '$450 000 000',
      location: 'Pereira, Risaralda'
    },
    {
      id: 8,
      image: 'assets/property2.png',
      title: 'Lujosa casa nueva',
      price: '$600 000 000',
      location: 'Medellín, Antioquia'
    },
    {
      id: 9,
      image: 'assets/property3.png',
      title: 'Hermosa casa campestre',
      price: '$520 000 000',
      location: 'Armenia, Quindío'
    }
  ];
}