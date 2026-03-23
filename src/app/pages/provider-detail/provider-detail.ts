import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { ServiceProvider } from '../../models/service-provider.model';

@Component({
  selector: 'app-provider-detail',
  imports: [RouterLink],
  templateUrl: './provider-detail.html',
  styleUrl: './provider-detail.css'
})
export class ProviderDetailComponent implements OnInit {
  private dataService = inject(MockDataService);
  private route = inject(ActivatedRoute);

  provider = signal<ServiceProvider | null>(null);
  notFound = signal(false);

  ngOnInit() {
    this.route.params.subscribe(params => {
      const p = this.dataService.getProviderById(params['id']);
      if (p) {
        this.provider.set(p);
      } else {
        this.notFound.set(true);
      }
    });
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(rating) ? '★' : '☆');
    }
    return stars;
  }
}
