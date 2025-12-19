import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { DailyComponent } from "../daily/daily.component";
import { Tabs } from '../shared/enums/tabs.enum';
import { TodayComponent } from "../today/today.component";

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, TodayComponent, DailyComponent],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.scss']
})
export class WeatherComponent {
  selectedTab: Tabs = Tabs.Today;
  Tabs = Tabs;

  @Output() tabChanged = new EventEmitter<Tabs>();

  selectTab(tab: Tabs): void {
    this.selectedTab = tab;
    this.tabChanged.emit(this.selectedTab);
  }
}