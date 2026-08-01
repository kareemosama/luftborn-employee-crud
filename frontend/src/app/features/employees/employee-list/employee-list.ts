import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList implements OnInit {
  private readonly employeeService = inject(EmployeeService);

  readonly employees = signal<Employee[]>([]);
  readonly errorMessage = signal<string | null>(null);
  readonly isLoading = signal(false);

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading.set(true);
    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.employees.set(employees);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load employees.');
        this.isLoading.set(false);
      },
    });
  }

  deleteEmployee(employee: Employee): void {
    if (!confirm(`Delete ${employee.name}?`)) {
      return;
    }

    this.employeeService.delete(employee.id).subscribe({
      next: () => this.employees.update((list) => list.filter((e) => e.id !== employee.id)),
      error: () => this.errorMessage.set('Failed to delete employee.'),
    });
  }
}
