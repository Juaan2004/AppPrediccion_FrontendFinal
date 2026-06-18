import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PredictionFilterPanelComponent } from './prediction-filter-panel.component';

describe('PredictionFilterPanelComponent', () => {
  let component: PredictionFilterPanelComponent;
  let fixture: ComponentFixture<PredictionFilterPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PredictionFilterPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PredictionFilterPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
