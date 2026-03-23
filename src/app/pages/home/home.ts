import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { ServiceCategory, ServiceProvider } from '../../models/service-provider.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  private dataService = inject(MockDataService);

  categories = signal<ServiceCategory[]>([]);
  featuredProviders = signal<ServiceProvider[]>([]);

  stats = [
    { icon: '👨‍🔧', value: '500+', label: 'Verified Professionals' },
    { icon: '📋', value: '10,000+', label: 'Bookings Completed' },
    { icon: '⭐', value: '4.8', label: 'Average Rating' },
    { icon: '🏙️', value: '50+', label: 'Cities Covered' }
  ];

  steps = [
    { icon: '🔍', title: 'Search Service', description: 'Browse through our wide range of home services or search for what you need.' },
    { icon: '📅', title: 'Book Appointment', description: 'Select your preferred date, time, and provide your address details.' },
    { icon: '✅', title: 'Get It Done', description: 'Our verified professional arrives at your doorstep and gets the job done.' }
  ];

  ngOnInit() {
    this.categories.set(this.dataService.getCategories());
    this.featuredProviders.set(this.dataService.getFeaturedProviders());
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(rating) ? '★' : '☆');
    }
    return stars;
  }
}
