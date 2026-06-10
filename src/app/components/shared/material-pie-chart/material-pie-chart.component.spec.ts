import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialPieChartComponent } from './material-pie-chart.component';

describe('MaterialPieChartComponent', () => {
  let component: MaterialPieChartComponent;
  let fixture: ComponentFixture<MaterialPieChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialPieChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialPieChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
