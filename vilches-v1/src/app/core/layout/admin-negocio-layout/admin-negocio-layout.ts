// Layout Exclusivo de Admin Negocio
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminNegocioNavbar } from '../../../shared/components/admin-negocio-navbar/admin-negocio-navbar';
import { Footer } from '../../../shared/components/footer/footer';

@Component({
  selector: 'app-admin-negocio-layout',
  standalone: true,
  imports: [RouterOutlet, AdminNegocioNavbar, Footer],
  templateUrl: './admin-negocio-layout.html',
  styleUrl: './admin-negocio-layout.css',
})
export class AdminNegocioLayout {

}
