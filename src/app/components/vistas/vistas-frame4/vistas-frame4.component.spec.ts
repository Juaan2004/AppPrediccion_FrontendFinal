import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VistasFrame4Component } from './vistas-frame4.component';

describe('VistasFrame4Component', () => {
  let component: VistasFrame4Component;
  let fixture: ComponentFixture<VistasFrame4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VistasFrame4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VistasFrame4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
