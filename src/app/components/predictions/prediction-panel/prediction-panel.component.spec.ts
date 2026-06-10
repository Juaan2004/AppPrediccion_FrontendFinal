import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PredictionPanelComponent } from './prediction-panel.component';

describe('PredictionPanelComponent', () => {
  let component: PredictionPanelComponent;
  let fixture: ComponentFixture<PredictionPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PredictionPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PredictionPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
