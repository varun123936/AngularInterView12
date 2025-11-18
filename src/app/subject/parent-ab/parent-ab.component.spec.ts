import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentABComponent } from './parent-ab.component';

describe('ParentABComponent', () => {
  let component: ParentABComponent;
  let fixture: ComponentFixture<ParentABComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParentABComponent]
    });
    fixture = TestBed.createComponent(ParentABComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
