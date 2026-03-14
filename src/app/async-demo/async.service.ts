import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsyncService {

  constructor() { }

  //promise example

  getDataWithPromise(): Promise<string>
  {
    return new Promise((resolve,reject) =>
    {
      setTimeout(() => {
        const success = true;

        if(success)
        {
          resolve('Data from Promise');
        }
        else{
          reject('Promise Error');
        }
      }, 2000)
    });
  }

  //Observable example

  getDataWithObservable() : Observable<string>
  {
    return new Observable((observer) => {
      let count =1;

      //Emit data every 1 sec
      const interval = setInterval(() =>
      {
        observer.next(`Observable Data ${count}`);
        count++;

        if(count>5)
        {
          observer.complete(); // finish stream
          clearInterval(interval);
        }
      },1000);
      return () => {
        clearInterval(interval);
      };
    });
  }
}
