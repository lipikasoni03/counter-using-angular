import { Component } from '@angular/core';
import { CounterLocal } from './counter-local/counter-local';
import { CounterDisplayComponent } from './shared/counter-display/counter-display';
import { CounterControlsComponent } from './shared/counter-controls/counter-controls';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CounterLocal,
    CounterControlsComponent,
    CounterDisplayComponent
],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
