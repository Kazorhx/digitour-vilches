import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-private-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './private-navbar.html',
  styleUrl: './private-navbar.css',
})
export class PrivateNavbar {
  
  private Auth = inject(Auth);

  user: any;

  ngOnInit() {
    this.user = this.Auth.getUser();
  }

  // líneas de arriba para el Administrador logueado
  
}
