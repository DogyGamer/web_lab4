import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
import {provideHttpClient, withInterceptors, withXsrfConfiguration} from "@angular/common/http";
import {sessionInterceptor} from "./interceptors/session.interceptor";
import {errorInterceptor} from "./interceptors/error.interceptor";

export const appConfig: ApplicationConfig = {
  providers: [
      provideZoneChangeDetection({ eventCoalescing: true }),
      provideRouter(routes),
        providePrimeNG({
            theme: {
              preset: Lara
            }
        }),
      provideHttpClient(
          withInterceptors([sessionInterceptor, errorInterceptor]),
          withXsrfConfiguration({
              cookieName: 'XSRF-TOKEN',
              headerName: 'X-XSRF-TOKEN'
          })
      )
  ]
};
