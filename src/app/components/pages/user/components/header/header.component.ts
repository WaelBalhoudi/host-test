import { Component, OnInit, Renderer2, ElementRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';  
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [FormsModule,CommonModule],  
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent{

}
