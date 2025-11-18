import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleSectionComponent } from './toggle-section.component';

describe('ToggleSectionComponent', () => {
  let component: ToggleSectionComponent;
  let fixture: ComponentFixture<ToggleSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToggleSectionComponent]
    });
    fixture = TestBed.createComponent(ToggleSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
