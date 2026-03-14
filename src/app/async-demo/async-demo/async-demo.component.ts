import { Component, OnDestroy } from '@angular/core';
import {CommonModule} from '@angular/common';
import {AsyncService} from '../async.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-async-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './async-demo.component.html',
  styleUrl: './async-demo.component.scss'
})
export class AsyncDemoComponent implements OnDestroy {

  //For promise result
  promiseResult: string ='';

  //for observable result
  observableResult: string ='';

  //to store subscription
  private subscription!: Subscription;

  constructor(private asyncService: AsyncService){}

  //Promise call

  loadWithPromise()
  {
    this.promiseResult = 'Loading...';

    this.asyncService.getDataWithPromise()
      .then((data)=> {
        this.promiseResult = data;
      })
      .catch((error)=> {
        this.promiseResult = error;
      });
  }

  //Observable Call

  loadWithObservable()
  {
    this.observableResult = 'Listening...';

    this.subscription =
      this.asyncService.getDataWithObservable()
        .subscribe({
          next: (data) => {
            this.observableResult = data;
          },

          error: (err)=> {
            this.observableResult = err;
          },
          complete: ()=>
          {
            this.observableResult = 'Observable Completed';
          }
        });
  }

// Cleanup
  ngOnDestroy()
  {
    if(this.subscription)
    {
      this.subscription.unsubscribe();
    }
  }
}
