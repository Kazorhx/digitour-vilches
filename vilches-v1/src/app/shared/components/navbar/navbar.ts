import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private Router_Process_Login: Router){}
  
  change_modal = false;
  login_admin = false;

  ProcessLogin(): void
  {
    this.Router_Process_Login.navigate(['']);
  }

  ChangeToAdmin(): void
  {
    this.login_admin = true;
  }

  ChangeToRegistry(): void
  {
    this.change_modal = true;
  }

  ChangeToLogin(): void
  {
    this.login_admin = false;
    
    if (this.change_modal === true)
    {
      this.change_modal = false;
    }
  }

}
