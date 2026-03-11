import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {

  constructor(private Router_Process_Login: Router){}
  
  ProcessLogin(): void
  {
    this.Router_Process_Login.navigate(['/auth']);
  }

}
