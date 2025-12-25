import { HttpInterceptorFn } from '@angular/common/http';

export const sessionInterceptor: HttpInterceptorFn = (req, next) => {
    const sessionReq = req.clone({
        withCredentials: true
    });

    return next(sessionReq);
};