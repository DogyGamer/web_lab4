import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);

    // Оставляем только имя пользователя
    username = signal<string | null>(localStorage.getItem('username'));
    isLoggedIn = computed(() => !!this.username());

    register(data: any) {
        return this.http.post('/api/auth/register', data);
    }

    login(data: any) {
        return this.http.post<any>('/api/auth/login', data).pipe(
            tap(res => {
                this.username.set(res.username);
                localStorage.setItem('username', res.username);
            })
        );
    }

    logout() {
        this.http.post('/api/auth/logout', {}).subscribe({
            next: () => this.clearSession(),
            error: () => this.clearSession()
        });
    }

    private clearSession() {
        localStorage.removeItem('username');
        this.username.set(null);
        this.router.navigate(['/login']);
    }

}