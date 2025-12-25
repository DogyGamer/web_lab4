import { Component } from '@angular/core';
import {InputformComponent} from "../../components/inputform/inputform.component";
import {HistoryTableComponent} from "../../components/history-table/history-table.component";
import {GraphComponent} from "../../components/graph/graph.component";

@Component({
  selector: 'app-main',
  imports: [InputformComponent, HistoryTableComponent, GraphComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.less'
})
export class MainComponent {

}
