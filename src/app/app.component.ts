import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClosureComponent } from './Closure/closure.component';
import { AsyncDemoComponent} from './async-demo/async-demo/async-demo.component';
import { SenderComponent } from './subject-demo/sender/sender.component';
import { ReceiverComponent } from './subject-demo/receiver/receiver.component';
import { OperatorsComponent } from './rxjs-maps/operators/operators.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ClosureComponent, AsyncDemoComponent, SenderComponent, ReceiverComponent, OperatorsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'PK_AngularConceptPractice';
}
