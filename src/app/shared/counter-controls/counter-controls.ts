import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterService } from '../counter';

@Component({
  selector: 'app-counter-controls',
  standalone: true,
  imports: [CommonModule],
 templateUrl: './counter-controls.html',
  styleUrl: './counter-controls.css'
})
export class CounterControlsComponent {
  constructor(private counterService: CounterService) {}

  increment() {
    this.counterService.increment();
  }

  decrement() {
    this.counterService.decrement();
  }

  reset() {
    this.counterService.reset();
  }
}
