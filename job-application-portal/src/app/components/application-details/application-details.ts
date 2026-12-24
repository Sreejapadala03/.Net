import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [CommonModule, DatePipe, CurrencyPipe, TitleCasePipe, RouterLink],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetails {
  private route = inject(ActivatedRoute);
  private applicationService = inject(ApplicationService);

  application = this.applicationService.getApplicationById(
    this.route.snapshot.paramMap.get('id') ?? ''
  );
}
