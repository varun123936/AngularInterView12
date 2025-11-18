import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-fork-join',
  templateUrl: './fork-join.component.html',
  styleUrls: ['./fork-join.component.css']
})
export class ForkJoinComponent implements OnInit {
data: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const userRequest = this.http.get('https://jsonplaceholder.typicode.com/users/1');
    const postRequest = this.http.get('https://jsonplaceholder.typicode.com/posts/1');

    forkJoin({ user: userRequest, post: postRequest }).subscribe({
      next: (result) => {
        this.data = result;
        console.log('Combined Data:', this.data);
      },
      error: (err) => console.error('Error:', err),
    });
  }

}
