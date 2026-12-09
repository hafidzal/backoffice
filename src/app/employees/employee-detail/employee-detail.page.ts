import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { EmployeeService } from '../employee.service';

const salaryFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateTimeFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeStyle: 'short',
});

function formatDateTime(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : dateTimeFormatter.format(date);
}

@Component({
  selector: 'app-employee-detail-page',
  imports: [RouterLink],
  templateUrl: './employee-detail.page.html',
  styleUrl: './employee-detail.page.scss',
})
export class EmployeeDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly employeeService = inject(EmployeeService);

  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly detail = computed(() => {
    const id = this.routeParams().get('id');
    const employee =
      id === null ? undefined : this.employeeService.findById(id);

    if (!employee) {
      return undefined;
    }

    return {
      employee,
      formattedSalary: salaryFormatter.format(employee.basicSalary),
      formattedBirthDate: formatDateTime(employee.birthDate),
      formattedDescription: formatDateTime(employee.description),
    };
  });
}
