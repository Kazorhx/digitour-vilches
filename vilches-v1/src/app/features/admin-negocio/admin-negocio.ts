import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-negocio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-negocio.html',
  styleUrl: './admin-negocio.css'
})
export class AdminNegocio {

  message_role: string = '';

  ngOnInit(): void
  {
    this.message_role = history.state.message;

    setTimeout(() => {
      this.message_role = '';
    }, 3000);
  }
}
