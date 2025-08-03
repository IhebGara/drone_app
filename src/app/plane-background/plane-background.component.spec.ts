import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaneBackgroundComponent } from './plane-background.component';

describe('PlaneBackgroundComponent', () => {
  let component: PlaneBackgroundComponent;
  let fixture: ComponentFixture<PlaneBackgroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlaneBackgroundComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaneBackgroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
