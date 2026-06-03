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
export class AdminNegocioNavbar {
  
  private authService = inject(Auth);
  private Private_Navbar_Route = inject(Router);

  user = this.authService.getUser();

  get businessId(): number {
    const u = this.user();
    return u?.business?.id || u?.business_id || 1;
  }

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
