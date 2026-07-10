import { Injectable } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  breadcrumbs: Array<{ label: string; url: string }> = [];

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.evaluarOrigenFlujo(this.activatedRoute.root);
        this.updateBreadcrumbs();
      });

    setTimeout(() => {
      if (this.breadcrumbs.length === 0) {
        this.updateBreadcrumbs();
      }
    });
  }

  private evaluarOrigenFlujo(route: ActivatedRoute): void {
    const children = route.children;
    for (const child of children) {
      const routeConfigPath = child.routeConfig?.path || '';

      if (routeConfigPath.includes('vilches/panoramas')) {
        sessionStorage.setItem('originaDesdePanoramas', 'true');
        return;
      } 
      
      if (routeConfigPath === 'vilches/organizacion' || routeConfigPath === '') {
        if (child.children.length === 0) {
          sessionStorage.removeItem('originaDesdePanoramas');
        }
      }
      
      this.evaluarOrigenFlujo(child);
    }
  }

  private updateBreadcrumbs(): void {
    const rootBreadcrumbs: Array<{ label: string; url: string }> = [
      { label: 'Home', url: '/vilches/organizacion' }
    ];
    this.breadcrumbs = this.createBreadcrumbs(this.activatedRoute.root, rootBreadcrumbs);
  }

  private createBreadcrumbs(
    route: ActivatedRoute,
    breadcrumbs: Array<{ label: string; url: string }> = []
  ): Array<{ label: string; url: string }> {
    const children: ActivatedRoute[] = route.children;

    if (children.length === 0) {
      return breadcrumbs;
    }

    const viajoDesdePanoramas = sessionStorage.getItem('originaDesdePanoramas') === 'true';

    for (const child of children) {
      const label = child.snapshot.data['breadcrumb'];
      const params = child.snapshot.params;
      const routeConfigPath = child.routeConfig?.path || '';

      if (label) {
        if (routeConfigPath === 'vilches/organizacion' || routeConfigPath === '') {
          return this.createBreadcrumbs(child, breadcrumbs);
        }

        if (routeConfigPath.includes('evento') || routeConfigPath.includes('pack')) {
          if (viajoDesdePanoramas) {
            breadcrumbs.push({ label: 'Panoramas', url: '/vilches/panoramas' });
          }

          const idNegocio = params['id1'];
          if (idNegocio) {
            breadcrumbs.push({ label: 'Negocio', url: `/vilches/negocio/${idNegocio}` });
          }
        } 
        
        else if (routeConfigPath.includes('vilches/negocio/:id')) {
          if (viajoDesdePanoramas) {
            breadcrumbs.push({ label: 'Panoramas', url: '/vilches/panoramas' });
          }
        }

        let currentUrl = '/' + routeConfigPath;
        if (child.snapshot.paramMap.keys.length > 0) {
          child.snapshot.paramMap.keys.forEach(key => {
            currentUrl = currentUrl.replace(`:${key}`, params[key]);
          });
        }

        breadcrumbs.push({ label: label, url: currentUrl });
      }

      breadcrumbs = this.createBreadcrumbs(child, breadcrumbs);
    }

    return breadcrumbs;
  }
}