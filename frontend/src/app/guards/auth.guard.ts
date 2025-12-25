import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    //скип глупого юзера если токен есть
    if (authService.isLoggedIn()) {
        return true;
    }

    // если нет — дадим глупому юзеру линк откуда он пришел и
    // нагло кинем обратно на логин
    return router.createUrlTree(['/login'], {
        queryParams: { returnUrl: state.url }
    });
};