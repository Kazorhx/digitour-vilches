import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Login } from '../../../features/auth/login/login';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [Login],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private authService = inject(Auth);
  
  tourist = this.authService.getTourist();
}
