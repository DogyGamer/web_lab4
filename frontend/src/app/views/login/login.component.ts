import {Component} from "@angular/core";
import {CardModule} from "primeng/card";
import {InputTextModule} from "primeng/inputtext";
import {ButtonModule} from "primeng/button";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {AuthService} from "../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
    standalone: true,
    imports: [CardModule, InputTextModule, ButtonModule, FormsModule, CommonModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.less']
})
export class LoginComponent {
    username = '';
    password = '';
    loading = false;
    errorMessage = '';
    fieldErrors: { [key: string]: string } = {};

    constructor(
        private authService: AuthService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        if (this.authService.isLoggedIn()) {
            this.router.navigateByUrl("/");
        }
    }

    private resetErrors() {
        this.errorMessage = '';
        this.fieldErrors = {};
    }

    private handleAuthError(err: any, defaultMsg: string) {
        this.loading = false;
        if (err.error) {
            if (typeof err.error === 'string') {
                this.errorMessage = err.error;
            } else if (err.error.error) {
                // Случай {"error": "..."}
                this.errorMessage = err.error.error;
            } else {
                // Случай {"username": "...", "password": "..."}
                this.fieldErrors = err.error;
                this.errorMessage = 'Ошибка валидации данных';
            }
        } else {
            this.errorMessage = defaultMsg;
        }
    }

    onLogin() {
        this.resetErrors();
        this.loading = true;
        this.authService.login({ username: this.username, password: this.password }).subscribe({
            next: () => {
                const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
                this.router.navigateByUrl(returnUrl);
            },
            error: (err) => this.handleAuthError(err, 'Неверный логин или пароль')
        });
    }

    onRegister() {
        this.resetErrors();
        this.loading = true;
        this.authService.register({ username: this.username, password: this.password }).subscribe({
            next: () => {
                this.loading = false;
                alert('Регистрация успешна! Теперь войдите.');
            },
            error: (err) => this.handleAuthError(err, 'Ошибка регистрации')
        });
    }
}