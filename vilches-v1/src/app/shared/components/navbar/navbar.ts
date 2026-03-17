import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Login } from '../../../features/auth/login/login';

@Component({
  selector: 'app-navbar',
  imports: [Login],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  
}
