import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from './services/auth';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FormsModule, HttpClientModule, RouterLink],
 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  showNavbar = true;
  isLoggedIn!: Observable<boolean>;

  constructor(private router: Router, private authService: AuthService) {
    this.router.events.subscribe(event =>{
      if (event instanceof NavigationEnd){
        this.showNavbar = !['/login','/register'].includes(event.urlAfterRedirects);
      }
    });
    this.isLoggedIn = this.authService.isLoggedIn$;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}