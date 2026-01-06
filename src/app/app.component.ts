import { Component } from '@angular/core';
import { ChildComponent } from './child/child.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [ChildComponent],
})
export class AppComponent {
  sayHello() {
    alert('Hello from parent through ng-content');
  }
}
