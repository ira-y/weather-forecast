import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayComponent } from './day.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { WeatherService } from '../shared/services/weather.service';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('DayComponent', () => {
  let component: DayComponent;
  let fixture: ComponentFixture<DayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayComponent],
      providers: [
        WeatherService,
        provideHttpClient(withInterceptorsFromDi())
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
