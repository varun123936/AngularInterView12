import { Component, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-comp-d',
  templateUrl: './comp-d.component.html',
  styleUrls: ['./comp-d.component.css']
})
export class CompDComponent implements OnInit {

  receivedText: string = '';

  constructor(private sharedService: ServiceService) {}

  ngOnInit() {
    this.sharedService.data$.subscribe(data => {
      this.receivedText = data;
    });
  }

}
