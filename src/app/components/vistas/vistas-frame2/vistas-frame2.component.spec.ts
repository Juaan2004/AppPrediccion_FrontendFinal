import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VistasFrame2Component } from './vistas-frame2.component';

describe('VistasFrame2Component', () => {
  let component: VistasFrame2Component;
  let fixture: ComponentFixture<VistasFrame2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VistasFrame2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VistasFrame2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
