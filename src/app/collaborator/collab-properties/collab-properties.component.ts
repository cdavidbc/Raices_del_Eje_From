import { Component } from '@angular/core';

interface CollabProperty {
  id: number;
  image: string;
  title: string;
  reference: string;
  starred: boolean;
  shared: boolean;
  marketplace: boolean;
  contacts: number;
}

@Component({
  selector: 'app-collab-properties',
  templateUrl: './collab-properties.component.html',
  styleUrls: ['./collab-properties.component.css']
})
export class CollabPropertiesComponent {
  properties: CollabProperty[] = [
    {
      id: 1,
      image: 'assets/property1.png',
      title: 'Casa moderna en Armenia',
      reference: 'REF001',
      starred: false,
      shared: true,
      marketplace: true,
      contacts: 5
    },
    {
      id: 2,
      image: 'assets/property2.png',
      title: 'Confortable casa suburbana',
      reference: 'REF002',
      starred: true,
      shared: false,
      marketplace: false,
      contacts: 2
    },
    {
      id: 3,
      image: 'assets/property3.png',
      title: 'Casa familiar con balcón',
      reference: 'REF003',
      starred: false,
      shared: true,
      marketplace: false,
      contacts: 8
    }
  ];

  toggleStar(property: CollabProperty): void {
    property.starred = !property.starred;
  }
  toggleShared(property: CollabProperty): void {
    property.shared = !property.shared;
  }
  toggleMarketplace(property: CollabProperty): void {
    property.marketplace = !property.marketplace;
  }
}