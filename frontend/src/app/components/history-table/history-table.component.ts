import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { PointService } from '../../services/point.service';
import {Button} from "primeng/button";

@Component({
  selector: 'app-history-table',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, Button],
  templateUrl: './history-table.component.html',
  styleUrl: './history-table.component.less'
})
export class HistoryTableComponent implements OnInit {
  public pointService: PointService = inject(PointService);

  ngOnInit() {
    this.pointService.getHistory();
  }

  onClearHistory() {
    if(confirm('Вы уверены, что хотите очистить историю?  Прям целиком и прям безвозвратно?')) {
      this.pointService.clearHistory().subscribe();
    }
  }
}