import { Component } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  /**
   * Selected filter values bound to the form controls. These are kept simple
   * string values since the component does not yet connect to a backend or
   * perform any real search.
   */
  query = '';
  propertyType: string = '';
  department: string = '';
  municipality: string = '';

  /**
   * Available departments and their respective municipalities. In a real
   * application this data would come from a service layer. Only a few
   * examples are provided for demonstration purposes.
   */
  departments: string[] = ['Quindío', 'Risaralda', 'Caldas', 'Antioquia', 'Norte del Valle'];
  municipalitiesByDepartment: { [key: string]: string[] } = {
    'Quindío': ['Armenia', 'Calarcá', 'Montenegro'],
    'Risaralda': ['Pereira', 'Dosquebradas', 'La Virginia'],
    'Caldas': ['Manizales', 'Villamaría', 'Chinchiná'],
    'Antioquia': ['Medellín', 'Envigado', 'Itagüí'],
    'Norte del Valle': ['Cartago', 'Obando', 'Alcalá']
  };

  /**
   * Returns the municipalities list for the currently selected department.
   */
  get municipalities(): string[] {
    return this.municipalitiesByDepartment[this.department] || [];
  }

  /**
   * Called when the user clicks the search button. The method currently
   * just logs the form values. This is where you would integrate the AI
   * backend or call a service to perform the property search.
   */
  onSearch(): void {
    console.log('Búsqueda ejecutada', {
      query: this.query,
      propertyType: this.propertyType,
      department: this.department,
      municipality: this.municipality
    });
    // TODO: trigger search service
  }
}