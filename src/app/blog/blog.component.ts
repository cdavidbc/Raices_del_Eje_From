import { Component } from '@angular/core';

interface BlogPost {
  title: string;
  image: string;
  summary: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  /**
   * Sample blog posts to populate the blog section. In a real system these
   * would be fetched from a CMS or API.
   */
  posts: BlogPost[] = [
    {
      title: 'Cómo hacer un estudio de títulos',
      image: 'assets/property1.png',
      summary: 'Aprende los pasos necesarios para un estudio de títulos exitoso.',
      date: '15/11/2025',
      category: 'Legal'
    },
    {
      title: '¿Qué tener en cuenta al comprar una casa?',
      image: 'assets/property2.png',
      summary: 'Consejos prácticos para la compra de vivienda en Colombia.',
      date: '02/11/2025',
      category: 'Compra'
    },
    {
      title: 'Tips para arrendar tu inmueble con éxito',
      image: 'assets/property3.png',
      summary: 'Recomendaciones para propietarios que desean arrendar su propiedad.',
      date: '20/10/2025',
      category: 'Arriendo'
    }
  ];
}