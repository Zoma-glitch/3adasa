import { Component, Input } from '@angular/core';
import { BlogData } from '../../interfaces/blog-data.Interface';

@Component({
  selector: 'app-home-article',
  imports: [],
  templateUrl: './home-article.component.html',
  styleUrl: './home-article.component.css',
})
export class HomeArticleComponent {
  @Input() post!: BlogData;
}
