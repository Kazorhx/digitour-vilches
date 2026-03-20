// Componente Navbar Exclusivo de Negocio
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-admin-business-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-business-navbar.html',
  styleUrl: './admin-business-navbar.css',
})
export class AdminBusinessNavbar implements OnInit {
  
  private authService = inject(Auth);

  public user: any;

  ngOnInit() {
    this.user = this.authService.getUser();
  }

}
