import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { PrivateLayout } from './core/layout/private-layout/private-layout';
import { AdminNegocioLayout } from './core/layout/admin-negocio-layout/admin-negocio-layout';
import { Auth } from './shared/components/auth/auth';
import { OrganizacionComponent } from './features/organizacion/organizacion.component'; // Importación de Juan
import { DetalleEventoComponent } from './features/detalle-evento/detalle-evento';
import { DetallePackComponent } from './features/detalle-pack/detalle-pack';
import { NegocioComponent } from './features/negocio/negocio';
import { Dashboard } from './features/dashboard/dashboard';
import { IndexAdminZone } from './features/adminzone/pages/index-admin-zone/index-admin-zone';
import { Display_Vilches_Resolver, Presentacion_Vilches_Resolve } from './features/adminzone/resolvers/cartel-vilches-resolver';
import { Perfil_Admin_Zone } from './features/adminzone/resolvers/admin-zone-resolver';
import { CartelVilches } from './features/adminzone/pages/cartel-vilches/cartel-vilches';
import { PerfilAdmin } from './shared/components/perfil-admin/perfil-admin';
import { RegisterAdmin } from './features/adminzone/pages/register-admin/register-admin';
import { InfoNegocioComponent } from './features/admin-negocio/info-negocio/info-negocio';
import { MultimediaNegocioComponent } from './features/admin-negocio/multimedia-negocio/multimedia-negocio';
import { EventosNegocioComponent } from './features/admin-negocio/eventos-negocio/eventos-negocio';
import { PromocionesNegocioComponent } from './features/admin-negocio/promociones-negocio/promociones-negocio';
import { PacksNegocioComponent } from './features/admin-negocio/packs-negocio/packs-negocio';
import { ServiciosNegocioComponent } from './features/admin-negocio/servicios-negocio/servicios-negocio';
import { AdminNegocio } from './features/admin-negocio/admin-negocio';
import { Perfil } from './features/perfil/perfil';
import { Aterrizaje } from './features/aterrizaje/aterrizaje';
import { Landing } from './features/landing/landing';
import { authguardGuard } from './core/guards/authguard-guard';
import { roleGuard } from './core/guards/role-guard';
import { Socios } from './features/socios/socios';
import { CambioContrasena } from './features/cambio-contrasena/cambio-contrasena';
import { CambioContrasenaAdminNegocio } from './features/admin-negocio/cambio-contrasena-admin-negocio/cambio-contrasena-admin-negocio';
import { OpcionesLecturaQrComponent } from './features/admin-negocio/opciones-lectura-qr/opciones-lectura-qr';
import { ConsumoQrComponent } from './features/admin-negocio/consumo-qr/consumo-qr';
import { PerfilNegocioComponent } from './features/admin-negocio/perfil-negocio/perfil-negocio';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        data: { breadcrumb: 'Home' },
        children: [
            // RUTAS PÚBLICAS (AQUÍ VA LO DE JUAN Y JORGE)
            { path: '', redirectTo: 'vilches/organizacion', pathMatch: 'full' },
            { path: 'vilches/organizacion', component: OrganizacionComponent, data: { breadcrumb: 'Home' } },
            { path: 'vilches/organizacion/negocio/:id1/evento/:id', component: DetalleEventoComponent, data: { breadcrumb: 'Evento' } },
            { path: 'vilches/organizacion/negocio/:id1/pack/:id', component: DetallePackComponent, data: { breadcrumb: 'Pack' } },
            { path: 'vilches/negocio/:id', component: NegocioComponent, data: { breadcrumb: 'Negocio' } },
            { path: 'vilches/panoramas', component: Socios, data: { breadcrumb: 'Panoramas' } },
            { path: 'vilches/perfil/:id', component: Perfil, data: { breadcrumb: 'Perfil' } },
            { path: 'vilches/aterrizaje', component: Aterrizaje },
            { path: 'aterrizaje-digitour', component: Landing },
            { path: 'vilches/cambio-contrasena-turista', component: CambioContrasena },
            { path: 'vilches/cambio-contrasena-admin', component: CambioContrasenaAdminNegocio },
            { path: 'vilches/registro-admin-negocio', component: RegisterAdmin },
            { path: 'vilches/qr-turista/:codigo', component: OpcionesLecturaQrComponent },
            { path: 'vilches/QR-turista/:codigo', component: OpcionesLecturaQrComponent },
        ]
    },
    {
        path: 'vilches/admin-zona',
        component: PrivateLayout,
        data: { roles: ['zone_admin'] },
        canActivate: [authguardGuard, roleGuard],
        children: [
            // RUTAS PRIVADAS (ADMINISTRADORES)
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: Dashboard, data: { breadcrumb: 'Inicio' } },
            { path: 'index', component: IndexAdminZone, data: { breadcrumb: 'Admin Index' } },
            // { path: 'adminzone/store', component: StoreAdminZone }
            { path: 'informacion-general', component: CartelVilches, resolve: { display: Display_Vilches_Resolver, presentacion: Presentacion_Vilches_Resolve } },
            { path: 'perfil-admin', component: PerfilAdmin, resolve: { userlogin: Perfil_Admin_Zone } },
        ]
    },
    {
        path: 'vilches/admin-negocio',
        component: AdminNegocioLayout,
        data: { roles: ['business_admin'] },
        canActivate: [authguardGuard, roleGuard],
        children: [
            // RUTAS PRIVADAS (MI NEGOCIO)
            { path: '', redirectTo: 'panel-control', pathMatch: 'full' },
            { path: 'panel-control', component: AdminNegocio, data: { breadcrumb: 'Panel de Control' } },
            { path: 'info', component: InfoNegocioComponent, data: { breadcrumb: 'Información' } },
            { path: 'multimedia', component: MultimediaNegocioComponent, data: { breadcrumb: 'Multimedia' } },
            { path: 'eventos', component: EventosNegocioComponent, data: { breadcrumb: 'Eventos' } },
            { path: 'promociones', component: PromocionesNegocioComponent, data: { breadcrumb: 'Promociones' } },
            { path: 'packs', component: PacksNegocioComponent, data: { breadcrumb: 'Packs' } },
            { path: 'servicios', component: ServiciosNegocioComponent, data: { breadcrumb: 'Servicios' } },
            { path: 'perfil', component: PerfilNegocioComponent, resolve: { userlogin: Perfil_Admin_Zone }, data: { breadcrumb: 'Perfil' } },
        ]
    },
];
