import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbService } from '../../../core/services/breadcrumbs.services';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-breadcrumbs',
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {
  public breadcrumbService = inject(BreadcrumbService);
  private authService = inject(Auth);
  get isUserLoggedIn(): boolean {
    const isAdmin = this.authService.getUser()();
    const isAdmin_Auth = this.authService.getUserAuthSignal()();
    const isTourist = this.authService.getTourist()();
    return !!isAdmin || !!isTourist || !!isAdmin_Auth;
  }
}
