import { Component } from '@angular/core';

@Component({
  selector: 'app-parent-ab',
  templateUrl: './parent-ab.component.html',
  styleUrls: ['./parent-ab.component.css']
})
export class ParentABComponent {

  activeComponent: string = 'A';


  showComponent(comp: string) {
    this.activeComponent = comp;
  }

}
