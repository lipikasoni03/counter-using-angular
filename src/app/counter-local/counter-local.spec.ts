import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterLocal } from './counter-local';

describe('CounterLocal', () => {
  let component: CounterLocal;
  let fixture: ComponentFixture<CounterLocal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterLocal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterLocal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
