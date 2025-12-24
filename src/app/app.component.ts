import { Component } from '@angular/core';
import { StationsComponent } from "./stations/stations.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StationsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ikony_sandBox';
}
