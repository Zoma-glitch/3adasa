import { Component, Input, input } from '@angular/core';
import { Statitem } from '../../interfaces/statitem.Interface';

@Component({
  selector: 'app-glass-card',
  imports: [],
  templateUrl: './glass-card.component.html',
  styleUrl: './glass-card.component.css',
})
export class GlassCardComponent {
@Input() data! : Statitem ;
}
