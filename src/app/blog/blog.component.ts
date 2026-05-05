import { Component, OnInit } from '@angular/core';
import { BlogData } from '../interfaces/blog-data.Interface';
import { BlogDataService } from '../services/blog-data.service';
import { CardComponent } from '../card/card.component';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { routes } from './../app.routes';
import { time } from 'console';

@Component({
  selector: 'app-blog',
  imports: [CardComponent, FormsModule, RouterLink],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent implements OnInit {
category = [
  {name : "الجميع"},
  {name : "إضاءة"},
  {name : "بورتريه"},
  {name : "مناظر طبيعية"},
  {name : "تقنيات"},
  {name : "معدات"},
]

selectedCategory = "الجميع"

posts:BlogData[] = [];

filteredPostsArray:BlogData[] = [];

paginatedPostsArray:BlogData[] = [];

pageNumbers:number[] = [];

curentPage = 1;

postsPerCard = 6

totalPages = 0

searchTerm = ""
constructor(
  private blogDataService:BlogDataService

  ,private activatedRoute:ActivatedRoute
){}

ngOnInit():void{
  this.posts = this.blogDataService.getArticles();
  console.log(this.posts)
  this.filterpost()
  this.activatedRoute.queryParams.subscribe((params) => {
    const category = params['category'];
    this.filterpost(category);
  })
}

filterpost(category?:string){

this.selectedCategory = category || this.selectedCategory ;
// this.filteredPosts = this.selectedCategory === "الجميع" ? this.posts : this.posts.filter(p => p.category === this.selectedCategory)
this.filteredPostsArray = this.posts.filter((p)=>{
  const matchCategory = this.selectedCategory === "الجميع" || p.category === this.selectedCategory
  const matchSearch =  p.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||p.excerpt.toLowerCase().includes(this.searchTerm.toLowerCase())
  return matchCategory && matchSearch
})
this.totalPages = Math.ceil(this.filteredPostsArray.length / this.postsPerCard)
this.pageNumbers = [...Array(this.totalPages).keys()].map((i) => i + 1)
this.curentPage = 1
this.paginatedPost()
}
paginatedPost(page?:number){

  if (page)this.curentPage = page
  const start = (this.curentPage -1) * this.postsPerCard
  const end = start + this.postsPerCard
  this.paginatedPostsArray = this.filteredPostsArray.slice(start, end)



}

clearInputs(){
  this.selectedCategory = "الجميع"
  this.searchTerm = ""
  this.filterpost()
}





}
