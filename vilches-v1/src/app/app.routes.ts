import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { PrivateLayout } from './core/layout/private-layout/private-layout';
import { AdminBusinessLayout } from './core/layout/admin-business-layout/admin-business-layout';
import { Auth } from './shared/components/auth/auth';
import { OrganizacionComponent } from './features/organizacion/organizacion.component'; // Importación de Juan
import { Negocio } from './features/negocio/negocio';
import { Dashboard } from './features/dashboard/dashboard';
import { IndexAdminZone } from './features/adminzone/pages/index-admin-zone/index-admin-zone';
import { StoreAdminZone } from './features/adminzone/pages/store-admin-zone/store-admin-zone';
import { InfoNegocioComponent } from './features/admin-negocio/info-negocio/info-negocio';
import { MultimediaNegocioComponent } from './features/admin-negocio/multimedia-negocio/multimedia-negocio';
import { EventosNegocioComponent } from './features/admin-negocio/eventos-negocio/eventos-negocio';
import { PromocionesNegocioComponent } from './features/admin-negocio/promociones-negocio/promociones-negocio';
import { PacksNegocioComponent } from './features/admin-negocio/packs-negocio/packs-negocio';
import { AdminNegocio } from './features/admin-negocio/admin-negocio';
import { Perfil } from './features/perfil/perfil';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            // RUTAS PÚBLICAS (AQUÍ VA LO DE JUAN Y JORGE)
            { path: 'organizacion', component: OrganizacionComponent },
            { path: 'negocio', component: Negocio },
            { path: 'perfil', component: Perfil }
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
            { path: 'dashboard', component: Dashboard },
            { path: 'adminzone/index', component: IndexAdminZone },
            // { path: 'adminzone/store', component: StoreAdminZone }
        ]
    },
    {
        path: 'admin-business',
        component: AdminBusinessLayout,
        children: [
            // RUTAS PRIVADAS (MI NEGOCIO)
            { path: 'dashboard', component: AdminNegocio },
            { path: 'info', component: InfoNegocioComponent },
            { path: 'multimedia', component: MultimediaNegocioComponent },
            { path: 'eventos', component: EventosNegocioComponent },
            { path: 'promociones', component: PromocionesNegocioComponent },
            { path: 'packs', component: PacksNegocioComponent }
        ]
    },
];
