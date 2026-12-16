import { Routes } from '@angular/router';
import { adminGuard } from '@core/admin-guard';
import { authGuard } from '@core/auth-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('@features/main/main/main').then((m) => m.Main),
        title: 'Main',
        children: [
            {
                path: '',
                loadComponent: () => import('@features/main/pages/home/home').then((m) => m.Home),
                title: 'Hoş geldiniz'
            },
            {
                path : 'entry',
                loadComponent: () => import('@features/main/pages/entry/entry').then((m) => m.Entry),
                title: 'İlan'
            },
            {
                path: '**',
                redirectTo: 'home',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: 'auth',
        loadComponent: () => import('@features/auth/auth/auth').then((m) => m.Auth),
        title: 'Auth',
        children: [
            {
                path: '',
                loadComponent: () => import('@features/auth/pages/login/login').then((m) => m.Login),
                title: 'Kullanıcı Girişi'
            },
            {
                path: 'register',
                loadComponent: () => import('@features/auth/pages/register/register').then((m) => m.Register),
                title: 'Kayıt Ol'
            },
        ]
    },
    {
        path: 'admin',
        loadComponent: () => import('@features/admin/admin/admin').then((m) => m.Admin),
        title: 'Admin',
        canActivate: [authGuard, adminGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('@features/admin/pages/dashboard/dashboard').then((m) => m.Dashboard),
                title: 'Yönetim Paneli'
            },
            {
                path: 'kinds',
                loadComponent: () => import('@features/admin/pages/kinds/kinds').then((m) => m.Kinds),
                title: 'Tür Yönetimi'
            },
            {
                path: 'members',
                loadComponent: () => import('@features/admin/pages/members/members').then((m) => m.Members),
                title: 'Üyeler'
            }
        ]
    }
];
         