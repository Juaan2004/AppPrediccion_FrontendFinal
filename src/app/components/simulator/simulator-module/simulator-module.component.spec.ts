import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulatorModuleComponent } from './simulator-module.component';

describe('SimulatorModuleComponent', () => {
  let component: SimulatorModuleComponent;
  let fixture: ComponentFixture<SimulatorModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimulatorModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimulatorModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
