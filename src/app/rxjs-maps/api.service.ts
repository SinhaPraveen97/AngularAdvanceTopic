import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // Fake API 1
  getUser(id: number): Observable<any> {

    return of({ id, name: 'User ' + id })
      .pipe(delay(1000)); // simulate delay
  }

  // Fake API 2
  getOrders(userId: number): Observable<any[]> {

    return of([
      { orderId: 1, userId },
      { orderId: 2, userId }
    ]).pipe(delay(1000));
  }
}
