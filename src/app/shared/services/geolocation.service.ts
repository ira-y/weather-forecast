import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { first, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {
  private apiUrl = 'https://geolocation-db.com/json/'
  
  private citySubject = new BehaviorSubject<string | null>('');
  
  city$ = this.citySubject.asObservable();

  constructor(private http: HttpClient) {}

  getUserLocation(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      first((response) => !!response),
      tap((response) => {
        if (response && response.city) {
          this.citySubject.next(response.city);
        }
      })
    );
  }

  setCity(city: string): void {
    this.citySubject.next(city);
  }
}
