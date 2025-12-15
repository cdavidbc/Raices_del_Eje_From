import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  stats = {
    properties: 8,
    totalClicks: 124,
    inquiries: 23,
    contacts: 12
  };
}