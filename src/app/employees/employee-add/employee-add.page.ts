import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FormControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  type ValidatorFn,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { EMPLOYEE_GROUPS } from '../employee.seed';
import { EmployeeService } from '../employee.service';

function formatLocalMinute(date: Date): string {
  const localTime = date.getTime() - date.getTimezoneOffset() * 60_000;
  return new Date(localTime).toISOString().slice(0, 16);
}

function endOfToday(): string {
  return `${formatLocalMinute(new Date()).slice(0, 10)}T23:59`;
}

function localDateTime(max?: () => string): ValidatorFn {
  return (control) => {
    const value = control.value;

    if (value === '') {
      return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
      return { dateTime: true };
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime()) || formatLocalMinute(date) !== value) {
      return { dateTime: true };
    }

    return max && value > max() ? { futureBirthDate: true } : null;
  };
}

const finiteNumber: ValidatorFn = ({ value }) =>
  value === null || Number.isFinite(value) ? null : { finiteNumber: true };

const knownGroup: ValidatorFn = ({ value }) =>
  value === '' || EMPLOYEE_GROUPS.some((group) => group === value)
    ? null
    : { unknownGroup: true };

@Component({
  selector: 'app-employee-add-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-add.page.html',
  styleUrl: './employee-add.page.scss',
})
export class EmployeeAddPage {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);

  protected readonly statuses = ['Active', 'Inactive'] as const;

  protected readonly form = this.formBuilder.group({
    username: ['', [Validators.required, Validators.pattern(/\S/)]],
    firstName: ['', [Validators.required, Validators.pattern(/\S/)]],
    lastName: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [Validators.required, localDateTime(endOfToday)]],
    basicSalary: new FormControl<number | null>(null, [
      Validators.required,
      finiteNumber,
    ]),
    status: ['', Validators.required],
    group: ['', [Validators.required, knownGroup]],
    description: ['', [Validators.required, localDateTime()]],
  });

  protected readonly groupSearch = signal('');

  private readonly selectedGroup = toSignal(
    this.form.controls.group.valueChanges,
    { initialValue: '' },
  );

  protected readonly filteredGroups = computed(() => {
    const search = this.groupSearch().trim().toLowerCase();
    const selected = this.selectedGroup();

    return EMPLOYEE_GROUPS.filter(
      (group) => group === selected || group.toLowerCase().includes(search),
    );
  });

  protected get maxBirthDate(): string {
    return endOfToday();
  }

  protected save(): void {
    this.form.controls.birthDate.updateValueAndValidity();

    const { basicSalary, ...fields } = this.form.getRawValue();

    if (this.form.invalid || basicSalary === null) {
      this.form.markAllAsTouched();
      return;
    }

    this.employeeService.add({
      ...fields,
      username: fields.username.trim(),
      firstName: fields.firstName.trim(),
      lastName: fields.lastName.trim(),
      basicSalary,
    });

    void this.router.navigate(['/employees'], {
      queryParamsHandling: 'preserve',
    });
  }
}