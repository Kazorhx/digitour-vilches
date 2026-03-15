import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { PrivateLayout } from './core/layout/private-layout/private-layout';
import { Auth } from './shared/components/auth/auth';
import { OrganizacionComponent } from './features/organizacion/organizacion.component'; // Importación de Juan
import { Negocio } from './features/negocio/negocio';

export const routes: Routes = [
    {
        path: '', 
        component: MainLayout,
        children: [
            // RUTAS PÚBLICAS (AQUÍ VA LO DE JUAN Y JORGE)
            { path: 'organizacion', component: OrganizacionComponent },
            { path: 'negocio', component:Negocio }
        ]
    },
    {
        path: 'auth',
        component: Auth
    },
    {
        path: 'privatelayout',
        component: PrivateLayout,
        children: [
            // RUTAS PRIVADAS (ADMINISTRADORES)
        ]
    },
];
