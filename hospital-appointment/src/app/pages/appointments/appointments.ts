
import { Component, ViewChild } from '@angular/core';
import { Appointment } from '../../models/appointment';
import { AppointmentForm } from '../../components/appointment-form/appointment-form';
import { AppointmentList } from '../../components/appointment-list/appointment-list';
import { AppointmentSummary } from '../../components/appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    AppointmentForm,
    AppointmentList,
    AppointmentSummary
  ],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments {
  appointments: Appointment[] = [];

  @ViewChild(AppointmentForm)
  appointmentFormComponent!: AppointmentForm;

  handleBooking(data: Omit<Appointment, 'id' | 'status'>): void {
    const newAppointment: Appointment = {
      ...data,
      id: Date.now(),
      status: 'Confirmed'
    };

    this.appointments = [...this.appointments, newAppointment];

    alert('Appointment booked successfully!');
  }

  cancelAppointment(id: number): void {
    this.appointments = this.appointments.map(appointment =>
      appointment.id === id
        ? { ...appointment, status: 'Cancelled' }
        : appointment
    );
  }

  clearAppointmentForm(): void {
    this.appointmentFormComponent.resetAppointmentForm();
  }

  focusPatientName(): void {
    this.appointmentFormComponent.focusPatientName();
  }
}
