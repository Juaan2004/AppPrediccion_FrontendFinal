import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistrictBarChartComponent } from './district-bar-chart.component';

describe('DistrictBarChartComponent', () => {
  let component: DistrictBarChartComponent;
  let fixture: ComponentFixture<DistrictBarChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DistrictBarChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DistrictBarChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
