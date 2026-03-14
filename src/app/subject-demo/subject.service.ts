import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  // Normal Subject (no memory)
  private subject = new Subject<string>();

  // BehaviorSubject (with memory)
  private behaviorSubject = new BehaviorSubject<string>('Initial Value');

  // Expose as Observable (best practice)
  public subject$ = this.subject.asObservable();
  public behavior$ = this.behaviorSubject.asObservable();

  // Emit data
  sendWithSubject(data: string) {
    this.subject.next(data); // emit
  }

  sendWithBehavior(data: string) {
    this.behaviorSubject.next(data); // emit
  }
}
