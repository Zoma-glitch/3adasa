import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { on } from 'events';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
isScrolled: boolean = false;
@HostListener("window:scroll", [])
onWindowScroll(){
this.isScrolled = window.scrollY > 10;
}

}



