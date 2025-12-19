import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, Input, OnInit, resolveForwardRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Tabs } from '../shared/enums/tabs.enum';
import { GeolocationService } from '../shared/services/geolocation.service';
import { WeatherService } from '../shared/services/weather.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent implements OnInit {
  destroyRef = inject(DestroyRef);
  inputText = new FormControl<string>('');
  description: any;

  @Input() selectedTab!: Tabs;

  constructor(
    public geolocationService: GeolocationService,
    private weatherService: WeatherService,
  ) {}

  ngOnInit(): void {
    this.setInitialCity();
  }

  setInitialCity(): void {
    this.geolocationService.city$
      .pipe(
        first((city) => !!city),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((cityName) => {
        this.inputText.setValue(cityName);
      });
  }

  search(): void {
    if (!this.inputText.value) {
      return;
    }

    this.geolocationService.setCity(this.inputText.value!)
    this.weatherService.getForecast(this.selectedTab)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((response) => {
        if (this.selectedTab === Tabs.Today) {
          this.weatherService.setOneDayForecast(response.data[0]);
        }

        if (this.selectedTab === Tabs.Daily7) {
          this.weatherService.setSevenDaysForecast(response.data);
        }
      });
  }
}
