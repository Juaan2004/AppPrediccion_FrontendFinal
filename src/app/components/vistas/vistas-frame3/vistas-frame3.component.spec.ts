import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VistasFrame3Component } from './vistas-frame3.component';

describe('VistasFrame3Component', () => {
  let component: VistasFrame3Component;
  let fixture: ComponentFixture<VistasFrame3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VistasFrame3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VistasFrame3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
