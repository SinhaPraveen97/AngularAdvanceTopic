import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CounterService {

  constructor() { }

  private value =0;

  increment()
  {
    return this.value++;
  }

  decrement(){
    return this.value--;
  }

  getValue()
  {
    return this.value;
  }
}
