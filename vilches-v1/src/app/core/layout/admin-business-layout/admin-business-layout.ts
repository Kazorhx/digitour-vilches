// Layout Exclusivo de Admin Negocio
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminBusinessNavbar } from '../../../shared/components/admin-business-navbar/admin-business-navbar';
import { Footer } from '../../../shared/components/footer/footer';

@Component({
  selector: 'app-admin-business-layout',
  standalone: true,
  imports: [RouterOutlet, AdminBusinessNavbar, Footer],
  templateUrl: './admin-business-layout.html',
  styleUrl: './admin-business-layout.css',
})
export class AdminBusinessLayout {

}
