import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VistasFrame1Component } from './vistas-frame1.component';

describe('VistasFrame1Component', () => {
  let component: VistasFrame1Component;
  let fixture: ComponentFixture<VistasFrame1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VistasFrame1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VistasFrame1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
