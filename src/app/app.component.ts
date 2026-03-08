import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventFormComponent } from './components/event-form/event-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EventFormComponent],
  template: '<app-event-form></app-event-form>',
  styleUrls: ['./app.component.css']
})
export class AppComponent { 
  title = 'First-App';
}