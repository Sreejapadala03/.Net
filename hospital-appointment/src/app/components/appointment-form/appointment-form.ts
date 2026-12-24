
import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<any>();

  @ViewChild('appointmentNgForm')
  appointmentNgForm!: NgForm;

  @ViewChild('patientNameInput')
  patientNameInput!: ElementRef<HTMLInputElement>;

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': ['Dr. Rahul Sharma', 'Dr. Priya Reddy'],
    'Cardiology': ['Dr. Arjun Kumar', 'Dr. Meera Rao'],
    'Dermatology': ['Dr. Sneha Patel', 'Dr. Kiran Reddy'],
    'Orthopedics': ['Dr. Vikram Singh', 'Dr. Anjali Rao'],
    'Neurology': ['Dr. Amit Verma', 'Dr. Divya Sharma']
  };

  appointment = this.createEmptyAppointment();

  minDate = this.getTodayDate();

  private createEmptyAppointment() {
    return {
      patientName: '',
      email: '',
      phone: '',
      age: null as number | null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      terms: false
    };
  }

  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  getDoctors(): string[] {
    return this.doctors[this.appointment.department] || [];
  }

  onDepartmentChange(): void {
    this.appointment.doctorName = '';
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const newAppointment = {
      patientName: this.appointment.patientName.trim(),
      email: this.appointment.email,
      phone: this.appointment.phone,
      age: Number(this.appointment.age),
      gender: this.appointment.gender,
      department: this.appointment.department,
      doctorName: this.appointment.doctorName,
      appointmentDate: this.appointment.appointmentDate,
      appointmentTime: this.appointment.appointmentTime,
      reason: this.appointment.reason.trim()
    };

    this.appointmentBooked.emit(newAppointment);

    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.appointment = this.createEmptyAppointment();
    this.appointmentNgForm?.resetForm(this.appointment);
  }

  focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }
}
