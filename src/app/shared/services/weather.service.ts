import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, first, Observable, switchMap, of, filter } from 'rxjs';
import { GeolocationService } from './geolocation.service';

interface CacheEntry {
  data: any;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private weatherUrl = 'https://api.weatherbit.io/v2.0/forecast/daily?key=ffd31f783cc04d959632254880e98e8c&lang=en&city=';
  
  private readonly CACHE_DURATION = 10 * 60 * 1000;

  private cache = new Map<string, CacheEntry>();

  private forecastOneDaySubject = new BehaviorSubject<any>(null);

  forecastOneDay$ = this.forecastOneDaySubject.asObservable();

  private forecastSevenDaysSubject = new BehaviorSubject<any[]>([]);

  forecastSevenDays$ = this.forecastSevenDaysSubject.asObservable();

  constructor(
    private http: HttpClient,
    private geolocationService: GeolocationService
  ) {}

  private getCacheKey(city: string, days: number): string {
    return `${city}_${days}`;
  }

  private isCacheValid(entry: CacheEntry): boolean {
    return Date.now() - entry.timestamp < this.CACHE_DURATION;
  }

  getForecast(days: number): Observable<any> {
    return this.geolocationService.city$
      .pipe(
        first((city): city is string => !!city),
        switchMap((city) => {
          const cacheKey = this.getCacheKey(city, days);
          const cachedEntry = this.cache.get(cacheKey);
          if (cachedEntry && this.isCacheValid(cachedEntry)) {
            return of(cachedEntry.data);
          }

          return this.http.get(`${this.weatherUrl}${city}&days=${days}`)
            .pipe(
              switchMap((data) => {
                this.cache.set(cacheKey, {
                  data,
                  timestamp: Date.now()
                });
                return of(data);
              })
            );
        })
      );
  }

  setOneDayForecast (forecast: any): void {
    this.forecastOneDaySubject.next(forecast);
  }

  setSevenDaysForecast (forecast: any): void {
    this.forecastSevenDaysSubject.next(forecast);
  }

  clearCache(): void {
    this.cache.clear();
  }
}