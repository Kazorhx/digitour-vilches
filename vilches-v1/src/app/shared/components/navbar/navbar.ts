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
  
  ProcessLogin(): void
  {
    this.Router_Process_Login.navigate(['']);
  }

}
