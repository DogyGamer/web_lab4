import { Routes } from '@angular/router';
import {MainLayoutComponent} from "./layout/main-layout/main-layout.component";
import {LoginComponent} from "./views/login/login.component";
import {MainComponent} from "./views/main/main.component";

export const routes: Routes = [
    {
        path: "",
        component: MainLayoutComponent, // Оболочка для всех дочерних путей
        children: [
            { path: 'login', component: LoginComponent },
            { path: 'dashboard', component: MainComponent },
            { path: "", redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },
    // Можно создать другой путь без лейаута (например, для страницы 404 или лендинга)
    // { path: 'error', component: ErrorComponent }
];
