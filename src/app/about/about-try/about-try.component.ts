import { Component, Input } from '@angular/core';
import { AboutComponent } from '../about.component';
import { AboutTry1 } from '../../interfaces/about-try1.Interface';

@Component({
  selector: 'app-about-try',
  imports: [],
  templateUrl: './about-try.component.html',
  styleUrl: './about-try.component.css',
})
export class AboutTryComponent {
@Input() aboutTry!: AboutTry1;

}
