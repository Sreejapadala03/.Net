import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';

@Component({
  selector: 'app-applications-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './applications-list.html',
  styleUrl: './applications-list.css'
})
export class ApplicationsList {
  private applicationService = inject(ApplicationService);

  searchText = '';
  selectedRole = '';

  get applications() {
    return this.applicationService.getAllApplications();
  }

  get jobRoles(): string[] {
    return [...new Set(
      this.applications.map(app => app.professionalInformation.jobRole)
    )];
  }

  get filteredApplications() {
    return this.applications.filter(app => {
      const nameMatches = app.personalInformation.fullName
        .toLowerCase()
        .includes(this.searchText.toLowerCase().trim());

      const roleMatches = !this.selectedRole ||
        app.professionalInformation.jobRole === this.selectedRole;

      return nameMatches && roleMatches;
    });
  }

  deleteApplication(id: string): void {
    if (confirm('Are you sure you want to delete this application?')) {
      this.applicationService.deleteApplication(id);
    }
  }
}
