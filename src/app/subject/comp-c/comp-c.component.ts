import { Component } from '@angular/core';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-comp-c',
  templateUrl: './comp-c.component.html',
  styleUrls: ['./comp-c.component.css']
})
export class CompCComponent {
inputText: string = '';


constructor(private sharedService: ServiceService) {}

  send() {
    this.sharedService.sendData(this.inputText);
  }

}
