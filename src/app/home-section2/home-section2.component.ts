import { Component } from '@angular/core';
import { BlogData } from '../interfaces/blog-data.Interface';
import { BlogDataService } from './../services/blog-data.service';
import { HomeArticleComponent } from "./home-article/home-article.component";

@Component({
  selector: 'app-home-section2',
  imports: [HomeArticleComponent],
templateUrl: './home-section2.component.html',
  styleUrl: './home-section2.component.css',
})
export class HomeSection2Component {
posts:BlogData[]=[]
constructor(private blogDataService:BlogDataService){

}
ngOnInit():void{
this.posts=this.blogDataService.getArticles()
}
}
