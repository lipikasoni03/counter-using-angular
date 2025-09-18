import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-local',
  imports: [],
  templateUrl: './counter-local.html',
  styleUrl: './counter-local.css'
})
export class CounterLocal {
counter = 0;

  increment() { this.counter++; }
  decrement() { this.counter--; }
  reset() { this.counter = 0; }
}
