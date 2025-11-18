import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-life-cycle1',
  templateUrl: './life-cycle1.component.html',
  styleUrls: ['./life-cycle1.component.css']
})
export class LifeCycle1Component implements OnInit {

  http=inject(HttpClient)
  ngOnInit(): void {
    this.getUser();
  }

  getUser(){
    this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((data)=>{

    })
  }

}
