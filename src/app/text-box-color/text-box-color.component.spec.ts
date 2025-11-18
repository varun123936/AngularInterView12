import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextBoxColorComponent } from './text-box-color.component';

describe('TextBoxColorComponent', () => {
  let component: TextBoxColorComponent;
  let fixture: ComponentFixture<TextBoxColorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TextBoxColorComponent]
    });
    fixture = TestBed.createComponent(TextBoxColorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
