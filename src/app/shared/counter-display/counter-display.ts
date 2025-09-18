import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterService } from '../counter';

@Component({
  selector: 'app-counter-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-display.html',
  styleUrl: './counter-display.css'
})
export class CounterDisplayComponent {
  counter = 0;

  constructor(private counterService: CounterService) {
    this.counterService.counter$.subscribe(value => {
      this.counter = value;
    });
  }
  }

