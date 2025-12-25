import { Component, ElementRef, ViewChild, AfterViewInit, inject, effect } from '@angular/core';
import { PointService } from '../../services/point.service';

@Component({
  selector: 'app-graph',
  standalone: true,
  templateUrl: './graph.component.html',
  styleUrl: './graph.component.less'
})
export class GraphComponent implements AfterViewInit {
  @ViewChild('graphCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private pointService = inject(PointService);
  private ctx!: CanvasRenderingContext2D;

  private readonly R_PIXELS = 140; // Чуть уменьшил радиус в пикселях, чтобы осям было куда расти
  private readonly COLOR_AXIS = 'rgba(162, 128, 137, 1)';
  private readonly COLOR_FILL = 'rgba(81, 226, 245, 0.6)';
  private readonly COLOR_STROKE = 'rgba(157, 249, 239, 1)';

  constructor() {
    effect(() => {
      this.pointService.history();
      this.pointService.currentR();
      this.draw();
    });
  }

  ngAfterViewInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.draw();
  }

  private draw() {
    if (!this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const rValue = this.pointService.currentR();
    const isValid = this.pointService.isRValid();

    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.drawShapes(cx, cy);
    this.drawAxis(canvas.width, canvas.height, cx, cy, isValid ? rValue : null);
    this.drawDots(cx, cy);
  }

  private drawShapes(cx: number, cy: number) {
    const ctx = this.ctx;
    const R = this.R_PIXELS;

    ctx.fillStyle = this.COLOR_FILL;
    ctx.strokeStyle = this.COLOR_STROKE;
    ctx.lineWidth = 1.5;

    // Прямоугольник (4-я четверть)
    ctx.beginPath();
    ctx.rect(cx, cy, R, -R/2);
    ctx.fill(); ctx.stroke();

    // Сектор круга (3-я четверть)
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R / 2, Math.PI , Math.PI*(3/2), false);
    ctx.lineTo(cx, cy);
    ctx.fill(); ctx.stroke();

    // Треугольник (2-я четверть)
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx -R/2, cy);
    ctx.lineTo(cx, cy + R);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  private drawAxis(w: number, h: number, cx: number, cy: number, rValue: number | null) {
    const ctx = this.ctx;
    const R = this.R_PIXELS;
    const padding = 25;

    ctx.beginPath();
    ctx.strokeStyle = this.COLOR_AXIS;
    ctx.lineWidth = 2;


    ctx.moveTo(padding, cy); ctx.lineTo(w - padding, cy);
    ctx.moveTo(cx, h - padding); ctx.lineTo(cx, padding);
    ctx.stroke();

    ctx.beginPath();
    // X arrow
    ctx.moveTo(w - padding, cy); ctx.lineTo(w - padding - 10, cy - 5);
    ctx.moveTo(w - padding, cy); ctx.lineTo(w - padding - 10, cy + 5);
    // Y arrow
    ctx.moveTo(cx, padding); ctx.lineTo(cx - 5, padding + 10);
    ctx.moveTo(cx, padding); ctx.lineTo(cx + 5, padding + 10);
    ctx.stroke();

    ctx.font = "14px Times New Roman";
    ctx.fillStyle = this.COLOR_AXIS;

    const labelR = rValue ? Number(rValue.toFixed(4)).toString() : "R";
    const labelR2 = rValue ? Number((rValue / 2).toFixed(4)).toString() : "R/2";

    // Подписи осей
    ctx.fillText("x", w - padding, cy - 15);
    ctx.fillText("y", cx + 15, padding);
    ctx.fillText("0", cx + 6, cy + 18);

    // Засечки и подписи на X
    this.drawStaticAxisMark(ctx, cx + R, cy, labelR);
    this.drawStaticAxisMark(ctx, cx + R/2, cy, labelR2);
    this.drawStaticAxisMark(ctx, cx - R, cy, "-" + labelR);
    this.drawStaticAxisMark(ctx, cx - R/2, cy, "-" + labelR2);

    // Засечки и подписи на Y
    this.drawStaticAxisMark(ctx, cx, cy - R, labelR);
    this.drawStaticAxisMark(ctx, cx, cy - R/2, labelR2);
    this.drawStaticAxisMark(ctx, cx, cy + R, "-" + labelR);
    this.drawStaticAxisMark(ctx, cx, cy + R/2, "-" + labelR2);
  }

  private drawStaticAxisMark(ctx: CanvasRenderingContext2D, x: number, y: number, label: string) {
    ctx.beginPath();
    ctx.lineWidth = 2;

    if (x === 200) {
      ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y);
      ctx.fillText(label, x + 10, y + 5);
    } else {
      ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5);
      ctx.fillText(label, x - 10, y + 20);
    }
    ctx.stroke();
  }

  private drawDots(cx: number, cy: number) {
    const history = this.pointService.history();
    history.forEach(dot => {
      const xPx = cx + (dot.x / dot.r) * this.R_PIXELS;
      const yPx = cy - (dot.y / dot.r) * this.R_PIXELS;

      this.ctx.beginPath();
      this.ctx.arc(xPx, yPx, 4, 0, Math.PI * 2);
      this.ctx.fillStyle = dot.hit ? "green" : "red";
      this.ctx.fill();
    });
  }

  onCanvasClick(event: MouseEvent) {
    const rValue = this.pointService.currentR();
    if (!this.pointService.isRValid()) {
      alert("Невозможно отправить точку: установите корректный R (0...3]");
      return;
    }
    if (!rValue || rValue <= 0) {
      alert("Сначала установите корректный R в форме!");
      return;
    }

    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const xRaw = event.clientX - rect.left;
    const yRaw = event.clientY - rect.top;

    const cx = this.canvasRef.nativeElement.width / 2;
    const cy = this.canvasRef.nativeElement.height / 2;

    const xMath = ((xRaw - cx) / this.R_PIXELS) * rValue;
    const yMath = ((cy - yRaw) / this.R_PIXELS) * rValue;

    this.pointService.sendGraphPoint({
      x: Number(xMath.toFixed(3)),
      y: Number(yMath.toFixed(3)),
      r: rValue
    }).subscribe();
  }
}