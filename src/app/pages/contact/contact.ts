import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contactForm: FormGroup;
  submitted = signal(false);

  contactInfo = [
    { icon: '📍', label: 'Address', value: 'CEC Campus, Landran, Mohali, Punjab - 140307' },
    { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
    { icon: '✉️', label: 'Email', value: 'support@fixitnow.com' },
    { icon: '🕐', label: 'Working Hours', value: 'Mon-Sat: 8:00 AM - 9:00 PM' }
  ];

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.controls[key].markAsTouched();
      });
      return;
    }

    this.submitted.set(true);
    this.contactForm.reset();
  }

  sendAnother() {
    this.submitted.set(false);
  }
}
