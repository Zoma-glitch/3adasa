import { Component } from '@angular/core';
import { CardComponent } from "../card/card.component";
import { BlogData } from '../interfaces/blog-data.Interface';
import { BlogDataService } from '../services/blog-data.service';

@Component({
  selector: 'app-home-section3',
  imports: [CardComponent],
  templateUrl: './home-section3.component.html',
  styleUrl: './home-section3.component.css',
})
export class HomeSection3Component {

posts:BlogData[]=[]
constructor(private blogDataService:BlogDataService){

}
ngOnInit():void{
const allPosts=this.posts=this.blogDataService.getArticles()
this.posts = allPosts.filter((p) => p.id >=4 && p.id < 7)
}


}
