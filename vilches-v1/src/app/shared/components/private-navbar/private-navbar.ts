import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-private-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './private-navbar.html',
  styleUrl: './private-navbar.css',
})
export class PrivateNavbar implements OnInit {
  
  private authService = inject(Auth);

  public user: any;

  ngOnInit() {
    this.user = this.authService.getUser();
  }

  // líneas de arriba para el Administrador logueado
  
}
