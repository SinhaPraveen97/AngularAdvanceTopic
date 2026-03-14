import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

import {
  map,
  switchMap,
  mergeMap,
  concatMap
} from 'rxjs/operators';

import { from } from 'rxjs';

@Component({
  selector: 'app-operators',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './operators.component.html'
})
export class OperatorsComponent {

  result: any[] = [];

  constructor(private api: ApiService) {}

  // ================= map =================
  useMap() {

    this.api.getUser(1)
      .pipe(

        // Transform data
        map(user => user.name)

      )
      .subscribe(name => {

        this.result = [name];
      });
  }

  // ================= switchMap =================
  useSwitchMap() {

    from([1, 2, 3]) // simulate fast inputs
      .pipe(

        switchMap(id =>
          this.api.getUser(id)
        )

      )
      .subscribe(user => {

        this.result.push(user.name);
      });
  }

  // ================= mergeMap =================
  useMergeMap() {

    from([1, 2, 3])
      .pipe(

        mergeMap(id =>
          this.api.getUser(id)
        )

      )
      .subscribe(user => {

        this.result.push(user.name);
      });
  }

  // ================= concatMap =================
  useConcatMap() {

    from([1, 2, 3])
      .pipe(

        concatMap(id =>
          this.api.getUser(id)
        )

      )
      .subscribe(user => {

        this.result.push(user.name);
      });
  }

  clear() {
    this.result = [];
  }
}
