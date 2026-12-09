import { Injectable, signal } from '@angular/core';

import type { Employee, NewEmployee } from './employee.model';
import { createEmployeeSeed } from './employee.seed';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly records = signal<readonly Readonly<Employee>[]>(
    createEmployeeSeed(),
  );

  readonly employees = this.records.asReadonly();

  findById(id: string): Readonly<Employee> | undefined {
    return this.records().find((employee) => employee.id === id);
  }

  add(input: NewEmployee): Readonly<Employee> {
    const employee: Readonly<Employee> = {
      ...input,
      id: crypto.randomUUID(),
    };

    this.records.update((current) => [...current, employee]);
    return employee;
  }
}