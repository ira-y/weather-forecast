import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { WeatherService } from '../shared/services/weather.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-today',
  templateUrl: './today.component.html',
  styleUrls: ['./today.component.scss'],
  imports: [CommonModule]
})
export class TodayComponent implements OnInit {
  todayForecast: any;
  temp!: number;
  feelsLike!: number;
  pressure!: number;
  formattedDate!: string;
  destroyRef = inject(DestroyRef);

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.getInitialForecast();
    this.setForecast();
  }

  getInitialForecast(): void {
    this.weatherService.getForecast(1)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((response) => {
        this.weatherService.setOneDayForecast(response.data[0]);
      });
  }

  setForecast(): void {
    this.weatherService.forecastOneDay$
      .pipe(
        filter((forecastOneDay) => !!forecastOneDay),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((forecastOneDay) => {
        this.todayForecast = forecastOneDay;
        this.temp = Math.round(this.todayForecast?.temp);
        this.feelsLike = Math.round((this.todayForecast?.app_min_temp + this.todayForecast?.app_max_temp) / 2);
        this.pressure = Math.round(this.todayForecast?.pres / 1.33322);
        this.formattedDate = this.formatDate(this.todayForecast?.datetime);
      })
  }

  private formatDate(dateString: string): string {
    const days: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    if (!dateString) return '';
    let [year, month, day]: number[] = dateString.split('-').map(Number);
    let date: Date = new Date(year, month - 1, day);

    return `${days[date.getDay()]} ${day.toString().padStart(2, '0')}.${month.toString().padStart(2, '0')}.${year}`;
  }
}
