import { Component, Input } from '@angular/core';
import { AboutTry2 } from '../../interfaces/about-try2.Interface';

@Component({
  selector: 'app-about-try2',
  imports: [],
  templateUrl: './about-try2.component.html',
  styleUrl: './about-try2.component.css',
})
export class AboutTry2Component {
@Input() aboutTry2! : AboutTry2
}
