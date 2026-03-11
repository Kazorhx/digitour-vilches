import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { Auth } from './shared/components/auth/auth';

export const routes: Routes = [
    {
        path: '', 
        component: MainLayout,
        children: []
    },
    {
        path: 'auth',
        component: Auth
    },
];
