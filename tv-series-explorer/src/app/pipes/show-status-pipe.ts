
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showStatus',
  standalone: true
})
export class ShowStatusPipe implements PipeTransform {
  transform(status: string | null | undefined): string {
    const statuses: Record<string, string> = {
      'Running': 'Currently Airing',
      'Ended': 'Series Completed',
      'To Be Determined': 'Status Pending',
      'In Development': 'Under Development'
    };

    return status ? statuses[status] || status : 'Not Available';
  }
}
