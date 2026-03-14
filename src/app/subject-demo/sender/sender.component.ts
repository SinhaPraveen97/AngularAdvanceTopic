import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubjectService } from '../subject.service';

@Component({
  selector: 'app-sender',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sender.component.html'
})
export class SenderComponent {

  constructor(private service: SubjectService) {}

  sendSubject() {
    this.service.sendWithSubject('Hello from Subject');
  }

  sendBehavior() {
    this.service.sendWithBehavior('Hello from BehaviorSubject');
  }
}
