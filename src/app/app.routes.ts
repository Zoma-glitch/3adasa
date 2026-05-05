import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BlogComponent } from './blog/blog.component';
import { AboutComponent } from './about/about.component';
import { Error404Component } from './error404/error404.component';
import { BlogDetailsComponent } from './blog-details/blog-details.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { TermsComponent } from './terms/terms.component';

export const routes: Routes = [
  {path:"", redirectTo: "home", title:'home', pathMatch: "full"},
  {path:"home", component:HomeComponent, title:'home'},
  {path:"blog", component:BlogComponent, title:'blog'},
  {path:"blog/:id", component:BlogDetailsComponent, title:'blog Details'},
  {path:"privacy", component:PrivacyComponent, title:' privacy'},
  {path:"terms", component:TermsComponent, title:' terms'},
  {path:"about", component:AboutComponent, title:'about'},
  {path:"**", component:Error404Component, title:'error404'},
];
