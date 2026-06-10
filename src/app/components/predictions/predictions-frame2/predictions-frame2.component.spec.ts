import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PredictionsFrame2Component } from './predictions-frame2.component';

describe('PredictionsFrame2Component', () => {
  let component: PredictionsFrame2Component;
  let fixture: ComponentFixture<PredictionsFrame2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PredictionsFrame2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PredictionsFrame2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
