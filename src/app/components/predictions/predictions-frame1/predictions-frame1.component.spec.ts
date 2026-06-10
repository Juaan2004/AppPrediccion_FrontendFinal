import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PredictionsFrame1Component } from './predictions-frame1.component';

describe('PredictionsFrame1Component', () => {
  let component: PredictionsFrame1Component;
  let fixture: ComponentFixture<PredictionsFrame1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PredictionsFrame1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PredictionsFrame1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
