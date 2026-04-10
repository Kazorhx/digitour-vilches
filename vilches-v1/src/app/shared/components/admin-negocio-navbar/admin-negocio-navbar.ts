// Componente Navbar Exclusivo de Negocio
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-admin-negocio-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-negocio-navbar.html',
  styleUrl: './admin-negocio-navbar.css',
})
export class AdminNegocioNavbar implements OnInit {
  
  private authService = inject(Auth);

  public user: any;

  ngOnInit() {
    this.user = this.authService.getUser();
  }

}
