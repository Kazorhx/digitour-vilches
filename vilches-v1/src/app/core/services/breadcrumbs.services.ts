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
      .subscribe((event: NavigationEnd) => {
        
        // 1. CONTROL DE HISTORIAL MEJORADO
        if (event.url.includes('/vilches/panoramas')) {
          sessionStorage.setItem('originaDesdePanoramas', 'true');
        } 
        // CORRECCIÓN CRÍTICA: Solo limpiamos si la URL es EXACTAMENTE el home de organización 
        // o la raíz. Si contiene "negocio" o "pack", NO limpiamos.
        else if (
          event.url === '/' || 
          event.url === '/vilches/organizacion' || 
          event.url.endsWith('/organizacion')
        ) {
          sessionStorage.removeItem('originaDesdePanoramas');
        }

        this.updateBreadcrumbs();
      });

    setTimeout(() => {
      if (this.breadcrumbs.length === 0) {
        this.updateBreadcrumbs();
      }
    });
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
        // Evitar duplicar el Home estático
        if (routeConfigPath === 'vilches/organizacion' || routeConfigPath === '') {
          return this.createBreadcrumbs(child, breadcrumbs);
        }

        // 2. INTERCEPCIÓN: PARA EVENTOS O PACKS (Tercer nivel)
        if (routeConfigPath.includes('evento') || routeConfigPath.includes('pack')) {
          if (viajoDesdePanoramas) {
            breadcrumbs.push({ label: 'Panoramas', url: '/vilches/panoramas' });
          }

          const idNegocio = params['id1'];
          if (idNegocio) {
            breadcrumbs.push({ label: 'Negocio', url: `/vilches/negocio/${idNegocio}` });
          }
        } 
        
        // 3. INTERCEPCIÓN: CUANDO ENTRAS AL NEGOCIO DIRECTO (Segundo nivel)
        else if (routeConfigPath.includes('vilches/negocio/:id')) {
          if (viajoDesdePanoramas) {
            breadcrumbs.push({ label: 'Panoramas', url: '/vilches/panoramas' });
          }
        }

        // 4. RECONSTRUCCIÓN DE LA URL DEL NODO ACTUAL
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