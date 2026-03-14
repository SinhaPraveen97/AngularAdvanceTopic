import { Component } from '@angular/core';
import { CounterService } from './Services/counter.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-closure',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './closure.component.html',
  styleUrls: ['./closure.component.scss']
})
export class ClosureComponent {

  public currentValue: number = 0;

  constructor(private counter : CounterService){}

  increment()
  {
    this.currentValue = this.counter.increment();
  }

  decrement()
  {
    this.currentValue = this.counter.decrement();
  }

  getValue()
  {
    this.currentValue = this.counter.getValue();
  }
}
