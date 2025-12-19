import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideHttpClient } from '@angular/common/http';
import { GeolocationService } from './shared/services/geolocation.service';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { Tabs } from './shared/enums/tabs.enum';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let app: AppComponent;
  let geolocationService: jasmine.SpyObj<GeolocationService>;

  beforeEach(async () => {
    const geoServiceSpy = jasmine.createSpyObj('GeolocationService', ['getUserLocation']);

    await TestBed.configureTestingModule({
      imports: [AppComponent], 
      providers: [
        GeolocationService, 
        provideHttpClient(),
        { provide: GeolocationService, useValue: geoServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    app = fixture.componentInstance;
    geolocationService = TestBed.inject(GeolocationService) as jasmine.SpyObj<GeolocationService>;
    geolocationService.getUserLocation.and.returnValue(of({}));
    geolocationService.city$ = of('Odessa');
  })

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Forecast');
  });

  it(`should call setUserLocation in ngOnInit`, () => {
    const setUserLocationSpy = spyOn(app, 'setUserLocation');

    app.ngOnInit();
    fixture.detectChanges();

    expect(setUserLocationSpy).toHaveBeenCalled();
  });

  it('should call geolocationService when calling setUserLocation', () => {
    app.setUserLocation();

    expect(geolocationService.getUserLocation).toHaveBeenCalled();
  });

  it('should update selectedTab when onTabChange is called', () => {
    app.onTabChange(Tabs.Today);
    expect(app.selectedTab).toBe(Tabs.Today);
  });
});
