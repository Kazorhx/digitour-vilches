import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { PrivateLayout } from './core/layout/private-layout/private-layout';
import { Auth } from './shared/components/auth/auth';
// IMPORTAR COMPONENTE!!!!

export const routes: Routes = [
    {
        path: '', 
        component: MainLayout,
        children: [
            // { path: 'nombre_ruta', componente: NombreComponente }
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
            // { path: 'nombre_ruta', componente: NombreComponente }
        ]
    },
];
