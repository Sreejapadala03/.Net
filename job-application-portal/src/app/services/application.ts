
import { Injectable } from '@angular/core';
import {
  ApplicationFormData,
  StoredApplication
} from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private applications: StoredApplication[] = [];
  private nextId = 1;

  // Add a new application
  addApplication(application: ApplicationFormData): StoredApplication {
    const {
      accountInformation,
      ...applicationData
    } = application;

    const storedApplication: StoredApplication = {
      ...applicationData,
      id: String(this.nextId++),
      accountInformation: {
        username: accountInformation.username,
        termsAccepted: accountInformation.termsAccepted
      },
      submittedAt: new Date().toISOString()
    };

    this.applications.push(storedApplication);

    return storedApplication;
  }

  // Get all applications
  getAllApplications(): StoredApplication[] {
    return this.applications.map(application =>
      structuredClone(application)
    );
  }

  // Get application by ID
  getApplicationById(id: string): StoredApplication | undefined {
    const application = this.applications.find(
      item => item.id === id
    );

    return application ? structuredClone(application) : undefined;
  }

  // Delete application
  deleteApplication(id: string): void {
    this.applications = this.applications.filter(
      application => application.id !== id
    );
  }
}
