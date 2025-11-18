import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-style1',
  templateUrl: './ng-style1.component.html',
  styleUrls: ['./ng-style1.component.css']
})
export class NgStyle1Component {

  tasks = [
    { name: 'Design UI', status: 'completed' },
    { name: 'Write API', status: 'in-progress' },
    { name: 'Test Features', status: 'pending' },
    { name: 'Deploy App', status: 'completed' }
  ];

}
