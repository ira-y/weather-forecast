import { Component, OnInit } from '@angular/core';
import { SearchComponent } from "./search/search.component";
import { Tabs } from './shared/enums/tabs.enum';
import { GeolocationService } from './shared/services/geolocation.service';
import { WeatherComponent } from "./weather/weather.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [SearchComponent, WeatherComponent]
})
export class AppComponent implements OnInit {
  selectedTab: Tabs = Tabs.Today;

  constructor(private geolocationService: GeolocationService) {}

  ngOnInit(): void {
    this.setUserLocation();
  }

  setUserLocation(): void {
    this.geolocationService.getUserLocation().subscribe();
  }

  onTabChange(newTab: Tabs): void {
    this.selectedTab = newTab;
  }
}
