import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddRideComponent } from './add-ride.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RideService } from '../../services/ride.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('AddRideComponent', () => {
  let component: AddRideComponent;
  let fixture: ComponentFixture<AddRideComponent>;
  let rideService: RideService;
  const routerSpy = { navigateByUrl: jasmine.createSpy('navigateByUrl') };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [AddRideComponent],
      providers: [
        RideService,
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddRideComponent);
    component = fixture.componentInstance;
    rideService = TestBed.inject(RideService);
    rideService._clearAllForTest();
    fixture.detectChanges();
  });

  it('form invalid when empty', () => {
    expect(component.form.valid).toBeFalse();
  });

  it('should add ride and navigate', () => {
    component.form.setValue({
      ownerEmployeeId: 'EMP1',
      vehicleType: 'Car',
      vehicleNo: 'V1',
      vacantSeats: 2,
      timeISO: (new Date()).toTimeString().slice(0,5),
      pickupPoint: 'P',
      destination: 'D'
    });
    component.submit();
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
    expect(rideService.getAll().length).toBe(1);
  });
});
