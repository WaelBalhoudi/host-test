import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { NgxSpinnerModule } from "ngx-spinner";

@Component({
  imports: [RouterOutlet,NgxSpinnerModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'EdlerCare';
 
}
