import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WasteLineChartComponent } from './waste-line-chart.component';

describe('WasteLineChartComponent', () => {
  let component: WasteLineChartComponent;
  let fixture: ComponentFixture<WasteLineChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WasteLineChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WasteLineChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
