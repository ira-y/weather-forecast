import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-day',
  templateUrl: './day.component.html',
  styleUrl: './day.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})

export class DayComponent implements OnInit{
  @Input() oneDayForecast: any;

  maxTemp!: number;
  minTemp!: number;
  formattedDate!: string;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.setWeatherData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['oneDayForecast'] && changes['oneDayForecast'].currentValue) {
      this.setWeatherData();
    }
  }

  setWeatherData(): void {
    this.maxTemp = Math.round(this.oneDayForecast?.app_max_temp);
    this.minTemp = Math.round(this.oneDayForecast?.app_min_temp);
    this.formattedDate = this.formatDate(this.oneDayForecast?.datetime);
    this.cdr.markForCheck();
  }

  private formatDate(dateString: string): string {
    const days: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    if (!dateString) return '';

    let [year, month, day]: number[] = dateString.split('-').map(Number);

    let date: Date = new Date(Date.UTC(year, month - 1, day));

    return `${days[date.getUTCDay()]} ${day.toString().padStart(2, '0')}.${month.toString().padStart(2, '0')}.${year}`;
  }
}