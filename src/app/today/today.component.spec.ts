import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodayComponent } from './today.component';
import { provideHttpClient } from '@angular/common/http';
import { WeatherService } from '../shared/services/weather.service';
import { SimpleChanges } from '@angular/core';

describe('TodayComponent', () => {
  let component: TodayComponent;
  let fixture: ComponentFixture<TodayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodayComponent], 
      providers: [
        WeatherService, 
        provideHttpClient() 
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TodayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
