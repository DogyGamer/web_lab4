import { Component, inject, signal } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { InputTextModule } from "primeng/inputtext";
import { KeyFilterModule } from 'primeng/keyfilter';
import { NgIf } from "@angular/common";
import { ButtonModule } from "primeng/button";
import { PointService } from '../../services/point.service'; // Создадим далее

@Component({
    selector: 'app-inputform',
    standalone: true,
    imports: [FormsModule, InputTextModule, KeyFilterModule, NgIf, ButtonModule],
    templateUrl: './inputform.component.html',
    styleUrl: './inputform.component.less'
})
export class InputformComponent {
    private pointService = inject(PointService);

    x: string = "";
    y: string = "";
    r: string = "";

    errorMessage = '';
    fieldErrors: { [key: string]: string } = {};

    private round(value: number): number {
        return Math.round(value * 10000) / 10000;
    }

    private processValue(field: 'x' | 'y' | 'r', min: number, max: number, isR: boolean = false): number | null {
        const rawValue = this[field]?.replace(',', '.').trim();

        if (!rawValue) {
            this.fieldErrors[field] = 'Поле не может быть пустым';
            if (isR) this.invalidateR();
            return null;
        }

        let num = parseFloat(rawValue);
        if (isNaN(num)) {
            this.fieldErrors[field] = 'Должно быть числом';
            if (isR) this.invalidateR();
            return null;
        }


        const roundedNum = this.round(num);


        this[field] = roundedNum.toString();

        if (isR && roundedNum < 1) {
            this.fieldErrors[field] = 'Радиус должен быть >= 1';
            this.invalidateR();
            return null;
        }

        if (roundedNum < min || roundedNum > max) {
            this.fieldErrors[field] = `Диапазон: [${min}; ${max}]`;
            if (isR) this.invalidateR();
            return null;
        }

        delete this.fieldErrors[field];
        return roundedNum;
    }

    // Обработчики расфокусировки (Blur)
    onXBlur() { this.processValue('x', -3, 3); }
    onYBlur() { this.processValue('y', -5, 3); }
    onRBlur() {
        const validR = this.processValue('r', 1, 3, true);
        if (validR !== null) {
            this.pointService.currentR.set(validR);
            this.pointService.isRValid.set(true);
        }
    }

    onRChange() {
        const num = parseFloat(this.r.replace(',', '.'));
        const rounded = this.round(num);
        if (!isNaN(rounded) && rounded > 0 && rounded <= 3) {
            this.pointService.currentR.set(rounded);
            this.pointService.isRValid.set(true);
        } else {
            this.invalidateR();
        }
    }

    private invalidateR() {
        this.pointService.currentR.set(null);
        this.pointService.isRValid.set(false);
    }

    onSubmit() {
        this.errorMessage = '';
        this.fieldErrors = {};


        const valX = this.processValue('x', -3, 3);
        const valY = this.processValue('y', -5, 3);
        const valR = this.processValue('r', 1, 3, true);

        if (valX !== null && valY !== null && valR !== null) {
            this.pointService.sendFormPoint({ x: valX, y: valY, r: valR }).subscribe({
                error: (err) => this.handleError(err)
            });
        }
    }

    private handleError(err: any) {
        if (err.status === 400 && typeof err.error === 'object') {
            this.fieldErrors = err.error;
        } else {
            this.errorMessage = err.error?.error || 'Ошибка сервера';
        }
    }
}