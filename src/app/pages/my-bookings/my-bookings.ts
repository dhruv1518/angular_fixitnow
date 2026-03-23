import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { AuthService } from '../../services/auth.service';
import { Booking } from '../../models/service-provider.model';

@Component({
  selector: 'app-my-bookings',
  imports: [RouterLink],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css'
})
export class MyBookingsComponent implements OnInit {
  private dataService = inject(MockDataService);
  auth = inject(AuthService);
  bookings = signal<Booking[]>([]);

  ngOnInit() {
    this.bookings.set(this.dataService.getBookings());
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Confirmed': return 'badge-success';
      case 'Pending': return 'badge-warning';
      case 'Completed': return 'badge-info';
      case 'Cancelled': return 'badge-danger';
      default: return 'badge-info';
    }
  }
}
