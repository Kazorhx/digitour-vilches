import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Login } from '../../../features/auth/login/login';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [Login, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private authService = inject(Auth);
  
  tourist = this.authService.getTourist();
  user = this.authService.getUser();
  public user_auth = this.authService.getUserAuthSignal();
  user_type = this.authService.loadUserType();
  
  CerrarSesionTourist(): void
  {
    // const id_page = Number(this.route.snapshot.paramMap.get('id'));
    this.authService.logout(null).subscribe({
      next: (get_logout) => {
        if (get_logout.success)
        {
          console.log(get_logout);

          this.authService.clearTourist();
        }
        else
        {
          console.log(get_logout);
        }
      },
      error: (error_logout) => { console.log(error_logout); }
    });
  }
  
  CerrarSesionUser(): void
  {
    this.authService.logout(null).subscribe({
      next: (get_logout) => {
        if (get_logout.success)
        {
          console.log(get_logout);

          this.authService.clearUser();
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
