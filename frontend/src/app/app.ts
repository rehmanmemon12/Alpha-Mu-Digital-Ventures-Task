import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './vehicle.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Application State as Signals
  vehicles = signal<Vehicle[]>([]);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');

  // Constants / Computed values
  private currentYear = new Date().getFullYear();
  minYear = signal(1886);
  maxYear = computed(() => this.currentYear + 1);

  // Injections
  private fb = inject(FormBuilder);
  private vehicleService = inject(VehicleService);

  // Reactive Form Definition with strict boundaries
  vehicleForm = this.fb.nonNullable.group({
    make: ['', [Validators.required, Validators.maxLength(50)]],
    model: ['', [Validators.required, Validators.maxLength(50)]],
    year: [null as number | null, [
      Validators.required, 
      Validators.min(this.minYear()), 
      Validators.max(this.maxYear())
    ]]
  });

  // Latest Angular Pattern: Converting Reactive Form streams to pure Signals
  // This lets the template instantly react to validity without async pipes!
  formValues = toSignal(this.vehicleForm.valueChanges, { initialValue: this.vehicleForm.value });
  formStatus = toSignal(this.vehicleForm.statusChanges, { initialValue: this.vehicleForm.status });

  constructor() {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.vehicleService.getAll().subscribe({
      next: (data) => this.vehicles.set(data),
      error: () => this.errorMessage.set('Failed to load vehicles.')
    });
  }

  onSubmit(): void {
    if (this.vehicleForm.invalid) {
      this.vehicleForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    const rawData = this.vehicleForm.getRawValue();

    this.vehicleService.add({
      make: rawData.make.trim(),
      model: rawData.model.trim(),
      year: rawData.year!
    }).subscribe({
      next: () => {
        this.successMessage.set('Vehicle added successfully.');
        this.vehicleForm.reset();
        this.loadVehicles();
      },
      error: () => this.errorMessage.set('Failed to add vehicle. Check your input.')
    });
  }
}
