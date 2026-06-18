import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialTrendChartComponent } from './material-trend-chart.component';

describe('MaterialTrendChartComponent', () => {
  let component: MaterialTrendChartComponent;
  let fixture: ComponentFixture<MaterialTrendChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialTrendChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialTrendChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
