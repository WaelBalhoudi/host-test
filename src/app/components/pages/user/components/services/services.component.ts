import { Component, ElementRef, OnInit } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
declare var $: any;

declare const Swiper: any; // Declare Swiper as a global variable

@Component({
  selector: 'app-services',
  imports: [HeroComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {

}