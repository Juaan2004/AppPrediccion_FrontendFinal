import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricalModuleComponent } from './historical-module.component';

describe('HistoricalModuleComponent', () => {
  let component: HistoricalModuleComponent;
  let fixture: ComponentFixture<HistoricalModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricalModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricalModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
