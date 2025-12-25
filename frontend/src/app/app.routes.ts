import { Routes } from '@angular/router';
import {MainLayoutComponent} from "./layout/main-layout/main-layout.component";
import {LoginComponent} from "./views/login/login.component";
import {MainComponent} from "./views/main/main.component";
import {authGuard} from "./guards/auth.guard";

export const routes: Routes = [
    {
        path: "",
        component: MainLayoutComponent, // Оболочка для всех дочерних путей
        children: [
            {
                path: 'login',
                component: LoginComponent
            },
            {
                path: 'main',
                component: MainComponent,
                canActivate: [authGuard]
            },
            {
                path: "",
                redirectTo: 'main',
                pathMatch: 'full'
            },
            { path: '**', redirectTo: 'main' }
        ]
    }
];
