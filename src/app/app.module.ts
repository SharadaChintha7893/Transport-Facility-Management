import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component'; // ✅ import HeaderComponent
import { AddRideComponent } from './components/add-ride/add-ride.component';
import { RideListComponent } from './components/ride-list/ride-list.component';
import { RideBookComponent } from './components/ride-book/ride-book.component';
import { RideFilterComponent } from './components/ride-filter/ride-filter.component';

const routes: Routes = [
  { path: 'riderList', component: RideListComponent },
  { path: 'add', component: AddRideComponent },
  { path: 'book/:id', component: RideBookComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    AppComponent  // only non-standalone components go here
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    // Import standalone components for use in templates and routing
    HeaderComponent,   // ✅ this fixes NG8001 for <app-header>
    AddRideComponent,
    RideListComponent,
    RideBookComponent,
    RideFilterComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
