import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DayComponent } from "../day/day.component";
import { WeatherService } from '../shared/services/weather.service';

@Component({
  selector: 'app-daily',
  imports: [DayComponent, AsyncPipe],
  templateUrl: './daily.component.html',
  styleUrl: './daily.component.scss'
})

export class DailyComponent implements OnInit{
  destroyRef = inject(DestroyRef);

  constructor(
    public weatherService: WeatherService,
  ) {}

  ngOnInit(): void {
    this.getInitialForecast();
  }

  getInitialForecast(): void {
    this.weatherService.getForecast(7)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((response) => {
        this.weatherService.setSevenDaysForecast(response.data);
      });
  }
}
