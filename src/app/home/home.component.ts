import { Component } from '@angular/core';
import { HomeSection1Component } from '../home-section1/home-section1.component';
import { HomeSection2Component } from "../home-section2/home-section2.component";
import { HomeSectionTryComponent } from "../home-section-try/home-section-try.component";
import { HomeSection3Component } from "../home-section3/home-section3.component";
import { HomeSection4Component } from "../home-section4/home-section4.component";


@Component({
  selector: 'app-home',
  imports: [HomeSection1Component, HomeSection2Component, HomeSectionTryComponent, HomeSection3Component, HomeSection4Component],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

}
