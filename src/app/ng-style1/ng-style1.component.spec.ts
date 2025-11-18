import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgStyle1Component } from './ng-style1.component';

describe('NgStyle1Component', () => {
  let component: NgStyle1Component;
  let fixture: ComponentFixture<NgStyle1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NgStyle1Component]
    });
    fixture = TestBed.createComponent(NgStyle1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
