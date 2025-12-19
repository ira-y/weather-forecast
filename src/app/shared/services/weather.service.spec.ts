import { TestBed } from '@angular/core/testing';
import { WeatherService } from './weather.service';
import { provideHttpClient } from '@angular/common/http';

describe('WeatherService', () => {
  let service: WeatherService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WeatherService, 
        provideHttpClient()
      ]
    });
    service = TestBed.inject(WeatherService); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy(); 
  });
});
