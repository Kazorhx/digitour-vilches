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
  private Private_Navbar_Route = inject(Router);

  user = this.authService.getUser();

  // líneas de arriba para el Administrador logueado
  
  CerrarSesion(): void
  {
    this.authService.logout(null).subscribe({
      next: (get_logout) => 
      {
        if (get_logout.success)
        {
          console.log(get_logout);

          this.authService.clearUser();

          this.Private_Navbar_Route.navigate(['']);
        }
        else
        {
          console.log(get_logout);
        }
      },
      error: (error_logout) => { console.log(error_logout); }
    });
  }
}
