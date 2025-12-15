import { Component } from '@angular/core';

interface Property {
  id: number;
  image: string;
  title: string;
  price: string;
  location: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  /**
   * List of featured properties that populate the carousel. Each entry
   * references an image stored in the assets folder and basic metadata. In a
   * real application these would be fetched from a backend.
   */
  properties: Property[] = [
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