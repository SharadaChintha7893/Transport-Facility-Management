import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'], // ✅ plural
  standalone: true,
  imports: [
    CommonModule, // ✅ for *ngIf, *ngFor
    FormsModule   // ✅ only if you use ngModel
  ],
  schemas: [
  CUSTOM_ELEMENTS_SCHEMA
],
})
export class HeaderComponent {
constructor(private router: Router){}
  bookRide(){
    this.router.navigateByUrl('/riderList');
  }
  addRide(){
    this.router.navigateByUrl('/add');
  }
}
