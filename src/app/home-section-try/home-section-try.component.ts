import { Component, Input } from '@angular/core';
import { log } from 'console';
import { CardTryComponent } from "./card-try/card-try.component";
import { CardTry } from '../interfaces/card-Try.Interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home-section-try',
  imports: [CardTryComponent, ],
  templateUrl: './home-section-try.component.html',
  styleUrl: './home-section-try.component.css',
})
export class HomeSectionTryComponent {
  card: CardTry[]=[
  {
    a:"/blog?category=إضاءة",
    icon:"fa-solid fa-sun",
    Title:'إضاءة',
    articleCount:'3 مقالة'
  },
  {
    a:"/blog?category=بورتريه",
    icon:"fa-solid fa-user",
    Title:'بورتريه',
    articleCount:'3 مقالة'
  },
  {
    a:"/blog?category=مناظر طبيعية",
    icon:"fa-solid fa-mountain-sun",
    Title:'مناظر طبيعية',
    articleCount:'2 مقالة'
  },
  {
    a:"/blog?category=تقنيات",
    icon:"fa-solid fa-sliders",
    Title:'تقنيات',
    articleCount:'5 مقالة'
  },
  {
    a:"/blog?category=معدات",
    icon:"fa-solid fa-sun",
    Title:'معدات',
    articleCount:'3 مقالة'
  },

  ]
}
