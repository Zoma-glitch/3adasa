import { Component, ElementRef, OnInit, QueryList, ViewChildren, viewChildren } from '@angular/core';
import { BlogData } from '../interfaces/blog-data.Interface';
import { BlogDataService } from './../services/blog-data.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { title } from 'node:process';

@Component({
  selector: 'app-blog-details',
  imports: [RouterLink],



templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.css',
})
export class BlogDetailsComponent implements OnInit{
post ? : BlogData;
posts : BlogData[] = [];

constructor(private blogDataService:BlogDataService , private route : ActivatedRoute){}


sections:{ id:string , title: string , content:string}[]=[]
ngOnInit():void{
// const slug = this.route.snapshot.paramMap.get('id');
this.route.paramMap.subscribe((params) => {
const slug = params.get('id');
const foundPost = this.blogDataService.getArticles().find((p) => p.slug === slug);
if (foundPost) {
this.post = foundPost;
this.splitContent(this.post.content)
}
this.posts = this.blogDataService.getArticles();
})
}

splitContent(content: string) {
 const posts = content.split('\n\n## ');
 this.sections = posts.map((part , index) => {

  if (index ===0 )return {id :'section-' +index , title : 'مقدمة', content: part}

  const lines = part.split('\n\n');
  const title = lines[0];
  const body = lines.slice(1).join('\n\n');

return {id :'section-' +index , title, content: body}

})}


@ViewChildren('sectionRef') sectionElements!: QueryList<ElementRef>;
scrollToSection(index: number) {
 const element = this.sectionElements.get(index);
 element?.nativeElement.scrollIntoView({ behavior: 'smooth' });
}



}

