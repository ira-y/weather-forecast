import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherComponent } from './weather.component';
import { provideHttpClient } from '@angular/common/http';
import { WeatherService } from '../shared/services/weather.service';
import { Tabs } from '../shared/enums/tabs.enum';

describe('WeatherComponent', () => {
  let component: WeatherComponent;
  let fixture: ComponentFixture<WeatherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherComponent],
      providers: [
        WeatherService,
        provideHttpClient()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update selectedTab and emit tabChanged event when selectTab is called', () => {
    spyOn(component.tabChanged, 'emit');
  
    component.selectTab(Tabs.Daily7);
  
    expect(component.selectedTab).toBe(Tabs.Daily7);
    expect(component.tabChanged.emit).toHaveBeenCalledWith(Tabs.Daily7);
  });
});
