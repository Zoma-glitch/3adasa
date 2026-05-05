import { Component, Input } from '@angular/core';
import { CardTry } from '../../interfaces/card-Try.Interface';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-card-try',
  imports: [RouterLink],
templateUrl: './card-try.component.html',
  styleUrl: './card-try.component.css',
})
export class CardTryComponent {
 @Input() cardTry!: CardTry;
}
