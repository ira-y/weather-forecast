import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyComponent } from './daily.component';
import { provideHttpClient } from '@angular/common/http';
import { WeatherService } from '../shared/services/weather.service';
import { of } from 'rxjs';

describe('DailyComponent', () => {
  let component: DailyComponent;
  let fixture: ComponentFixture<DailyComponent>;
  let weatherServiceSpy: jasmine.SpyObj<WeatherService>;

  beforeEach(async () => {
    const weatherSpy = jasmine.createSpyObj('WeatherService', ['getForecast', 'setSevenDaysForecast']);

    await TestBed.configureTestingModule({
      imports: [DailyComponent], 
      providers: [
        { provide: WeatherService, useValue: weatherSpy }, 
        provideHttpClient()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DailyComponent);
    component = fixture.componentInstance;
    weatherServiceSpy = TestBed.inject(WeatherService) as jasmine.SpyObj<WeatherService>;

    weatherServiceSpy.getForecast.and.returnValue(of(['Mock Forecast Data'])); 

    spyOn(console, 'log');
  });

  it('should call getForecast(7) on ngOnInit', () => {
    component.ngOnInit();
    expect(weatherServiceSpy.getForecast).toHaveBeenCalledOnceWith(7);
  });
});
