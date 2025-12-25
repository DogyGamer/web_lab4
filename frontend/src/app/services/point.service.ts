// src/app/core/services/point.service.ts
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface PointResponse {
  x: number; y: number; r: number;
  hit: boolean;
  timestamp: string;
  executionTime: number;
}

@Injectable({ providedIn: 'root' })
export class PointService {
  private http = inject(HttpClient);
  public currentR = signal<number | null>(null);
  public isRValid = signal<boolean>(false);

  private _history = signal<PointResponse[]>([]);
  public readonly history = this._history.asReadonly();


  getHistory() {
    return this.http.get<PointResponse[]>('/api/points/history').pipe(
        tap(data => this._history.set(data))
    ).subscribe();
  }


  private round(value: number): number {
    return Math.round(value * 10000) / 10000;
  }

  sendGraphPoint(data: any) {
    const payload = {
      x: this.round(data.x),
      y: this.round(data.y),
      r: this.round(data.r)
    };
    return this.http.post<PointResponse[]>('/api/points/check-graph', payload).pipe(
        tap(newData => this._history.set(newData))
    );
  }

  // Для отправки формы
  sendFormPoint(data: any) {
    const payload = {
      x: this.round(data.x),
      y: this.round(data.y),
      r: this.round(data.r)
    };
    return this.http.post<PointResponse[]>('/api/points/check-form', payload).pipe(
        tap(newData => this._history.set(newData))
    );
  }


  clearHistory() {
    return this.http.delete('/api/points/clear').pipe(
        tap(() => this._history.set([]))
    );
  }
}