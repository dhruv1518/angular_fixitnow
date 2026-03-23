import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { ServiceProvider, ServiceCategory } from '../../models/service-provider.model';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent implements OnInit {
  private dataService = inject(MockDataService);
  private route = inject(ActivatedRoute);

  allProviders = signal<ServiceProvider[]>([]);
  categories = signal<ServiceCategory[]>([]);
  searchQuery = signal('');
  selectedCategory = signal('all');
  selectedRating = signal(0);

  filteredProviders = computed(() => {
    let providers = this.allProviders();
    const query = this.searchQuery().toLowerCase();
    const category = this.selectedCategory();
    const minRating = this.selectedRating();

    if (category !== 'all') {
      providers = providers.filter(p => p.categoryId === category);
    }

    if (query) {
      providers = providers.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query)
      );
    }

    if (minRating > 0) {
      providers = providers.filter(p => p.rating >= minRating);
    }

    return providers;
  });

  ngOnInit() {
    this.allProviders.set(this.dataService.getProviders());
    this.categories.set(this.dataService.getCategories());

    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory.set(params['category']);
      }
    });
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  onCategoryFilter(categoryId: string) {
    this.selectedCategory.set(categoryId);
  }

  onRatingFilter(rating: number) {
    this.selectedRating.set(this.selectedRating() === rating ? 0 : rating);
  }

  clearFilters() {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
    this.selectedRating.set(0);
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(rating) ? '★' : '☆');
    }
    return stars;
  }
}
