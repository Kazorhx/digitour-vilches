import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-private-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './private-navbar.html',
  styleUrl: './private-navbar.css',
})
export class PrivateNavbar {
  
  private authService = inject(Auth);

  user = this.authService.getUser();

  // líneas de arriba para el Administrador logueado
  
}
