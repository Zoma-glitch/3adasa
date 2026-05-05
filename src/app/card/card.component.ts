import { Component, Input } from '@angular/core';
import { BlogData } from '../interfaces/blog-data.Interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
@Input() data! : BlogData
}
