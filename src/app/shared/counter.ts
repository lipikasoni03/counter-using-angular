import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root' // makes it available everywhere in your app
})
export class CounterService {
  private counterSubject = new BehaviorSubject<number>(0); // initial counter = 0
  counter$ = this.counterSubject.asObservable(); // observable to subscribe from components

  increment() {
    this.counterSubject.next(this.counterSubject.value + 1);
  }

  decrement() {
    this.counterSubject.next(this.counterSubject.value - 1);
  }

  reset() {
    this.counterSubject.next(0);
  }
}
