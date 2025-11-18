import { Component } from '@angular/core';

@Component({
  selector: 'app-toggle-section',
  templateUrl: './toggle-section.component.html',
  styleUrls: ['./toggle-section.component.css']
})
export class ToggleSectionComponent {
showDetails: boolean = false;
}
