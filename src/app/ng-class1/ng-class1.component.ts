import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-class1',
  templateUrl: './ng-class1.component.html',
  styleUrls: ['./ng-class1.component.css']
})
export class NgClass1Component {

users = ['Varun', 'Teja', 'Ramesh', 'Kiran'];
  selectedUser = 'Varun'; // default selected user

  selectUser(user: string) {
    this.selectedUser = user;
    debugger;
  }

}
