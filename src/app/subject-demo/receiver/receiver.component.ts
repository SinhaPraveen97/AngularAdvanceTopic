import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubjectService } from '../subject.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-receiver',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './receiver.component.html'
})
export class ReceiverComponent implements OnInit, OnDestroy {

  public subjectMsg = '';
  public behaviorMsg = '';

  private sub1!: Subscription;
  private sub2!: Subscription;

  constructor(private service: SubjectService) {}

  ngOnInit() {

    // Subscribe to Subject
    this.sub1 = this.service.subject$
      .subscribe(data => {
        this.subjectMsg = data;
      });

    // Subscribe to BehaviorSubject
    this.sub2 = this.service.behavior$
      .subscribe(data => {
        this.behaviorMsg = data;
      });
  }

  ngOnDestroy() {
    this.sub1.unsubscribe();
    this.sub2.unsubscribe();
  }
}
