import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss',
})
export class EmployeeForm implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly isEditMode = signal(false);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  private employeeId: number | null = null;

  readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    department: ['', [Validators.required, Validators.maxLength(100)]],
    role: ['', [Validators.required, Validators.maxLength(100)]],
    hireDate: ['', Validators.required],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    this.employeeId = Number(idParam);
    this.isEditMode.set(true);
    this.isLoading.set(true);

    this.employeeService.getById(this.employeeId).subscribe({
      next: (employee) => {
        this.form.patchValue(employee);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load employee.');
        this.isLoading.set(false);
      },
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const employee = {
      name: value.name!,
      email: value.email!,
      department: value.department!,
      role: value.role!,
      hireDate: value.hireDate!,
    };

    const request = this.isEditMode()
      ? this.employeeService.update(this.employeeId!, employee)
      : this.employeeService.create(employee);

    request.subscribe({
      next: () => this.router.navigate(['/employees']),
      error: (err) => this.errorMessage.set(err?.error?.message ?? 'Failed to save employee.'),
    });
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
