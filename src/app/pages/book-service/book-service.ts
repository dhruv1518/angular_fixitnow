import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { ServiceProvider, Booking } from '../../models/service-provider.model';

@Component({
  selector: 'app-book-service',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './book-service.html',
  styleUrl: './book-service.css'
})
export class BookServiceComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dataService = inject(MockDataService);

  bookingForm!: FormGroup;
  provider = signal<ServiceProvider | null>(null);
  submitted = signal(false);
  bookingSuccess = signal(false);

  timeSlots = [
    '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 1:00 PM',
    '2:00 PM - 3:00 PM',
    '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM',
    '5:00 PM - 6:00 PM'
  ];

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['providerId']) {
        const p = this.dataService.getProviderById(params['providerId']);
        if (p) this.provider.set(p);
      }
    });

    const preselectedService = this.route.snapshot.queryParams['service'] || '';

    this.bookingForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      serviceType: [preselectedService, [Validators.required]],
      preferredDate: ['', [Validators.required, this.futureDateValidator]],
      preferredTime: ['', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      notes: ['', [Validators.maxLength(500)]]
    });
  }

  futureDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      return { pastDate: true };
    }
    return null;
  }

  get f() {
    return this.bookingForm.controls;
  }

  onSubmit() {
    this.submitted.set(true);

    if (this.bookingForm.invalid) {
      Object.keys(this.bookingForm.controls).forEach(key => {
        this.bookingForm.controls[key].markAsTouched();
      });
      return;
    }

    const formVal = this.bookingForm.value;
    const p = this.provider();

    const newBooking: Booking = {
      id: 'b' + Date.now(),
      providerId: p?.id || '',
      providerName: p?.name || 'Unknown Provider',
      providerImage: p?.image || '',
      serviceName: formVal.serviceType,
      categoryName: p?.categoryName || '',
      date: formVal.preferredDate,
      time: formVal.preferredTime,
      address: formVal.address + ' - ' + formVal.pincode,
      phone: formVal.phone,
      status: 'Confirmed',
      notes: formVal.notes || '',
      totalPrice: p?.servicesOffered.find(s => s.name === formVal.serviceType)?.price || 0
    };

    this.dataService.addBooking(newBooking);
    this.bookingSuccess.set(true);
  }

  bookAnother() {
    this.bookingSuccess.set(false);
    this.submitted.set(false);
    this.bookingForm.reset();
  }
}
