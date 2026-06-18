import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricalFilterPanelComponent } from './historical-filter-panel.component';

describe('HistoricalFilterPanelComponent', () => {
  let component: HistoricalFilterPanelComponent;
  let fixture: ComponentFixture<HistoricalFilterPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricalFilterPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricalFilterPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
