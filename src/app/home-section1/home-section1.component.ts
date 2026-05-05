import { Component } from '@angular/core';
import { Statitem } from '../interfaces/statitem.Interface';
import { GlassCardComponent } from "./glass-card/glass-card.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home-section1',
  imports: [GlassCardComponent, RouterLink],
  templateUrl: './home-section1.component.html',
  styleUrl: './home-section1.component.css',
})
export class HomeSection1Component {
stats: Statitem[]=[
{
  icon:"fa-solid fa-newspaper",
  value:'+50',
  label:'مقالة'
},
{
  icon:"fa-solid fa-users",
  value:'+10ألف',
  label:'قارئ'
},
{
  icon:"fa-solid fa-folder-open",
  value:'4',
  label:'تصنيفات'
},
{
  icon:"fa-solid fa-pen-nib",
  value:'6',
  label:'كاتب'
},

]
}
