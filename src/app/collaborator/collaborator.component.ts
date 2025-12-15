import { Component } from '@angular/core';

@Component({
  selector: 'app-collaborator',
  templateUrl: './collaborator.component.html',
  styleUrls: ['./collaborator.component.css']
})
export class CollaboratorComponent {
  navOpen = true;
  toggleNav(): void {
    this.navOpen = !this.navOpen;
  }
}