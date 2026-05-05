import { Component } from '@angular/core';
import { AboutTryComponent } from './about-try/about-try.component';
import { AboutTry1 } from '../interfaces/about-try1.Interface';
import { AboutTry2Component } from './about-try2/about-try2.component';
import { AboutTry2 } from '../interfaces/about-try2.Interface';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  imports: [AboutTryComponent , AboutTry2Component],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
aboutTry: AboutTry1[]=[
  {
    icon:"fa-solid fa-users",
    articleCount:'+2مليون',
    Title:'قارئ شهرياً'
  },
  {
    icon:"fa-solid fa-newspaper",
    articleCount:'+500',
    Title:'مقالة منشورة'
  },
  {
    icon:"fa-solid fa-pen-nib",
    articleCount:' +50',
    Title:'كاتب خبير'
  },
  {

    icon:"fa-solid fa-book-open",
    articleCount:'+15',
    Title:'تصنيف'
  },

  ]
aboutTry2: AboutTry2[]=[
  {
    icon:"fa-solid fa-users",
    Title1:'الجودة أولاً',
    Title2:'قارئ شهريمحتوى مدروس ومكتوب بخبرة'
  },
  {
    icon:"fa-solid fa-bolt",
    Title1:'تركيز عمل',
    Title2:'أمثلة واقعية يمكنك تطبيقها اليوم'
  },
  {
    icon:"fa-solid fa-handshake",
    Title1:' المجتمع',
    Title2:' تعلم مع آلاف المصورين'
  },
  {

    icon:"fa-solid fa-arrows-rotate",
    Title1:'دائماً محدث',
    Title2:'أحدث الاتجاهات وأفضل الممارسات'
  },

  ]
}
