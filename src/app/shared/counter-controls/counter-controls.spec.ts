import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterControlsComponent } from './counter-controls';

describe('CounterControls', () => {
  let component: CounterControlsComponent;
  let fixture: ComponentFixture<CounterControlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterControlsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterControlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
