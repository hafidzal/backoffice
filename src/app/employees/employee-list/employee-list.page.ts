import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { getEmployeeList, type EmployeeListQuery } from './employee-list.query';
import { EMPLOYEE_GROUPS } from '../employee.seed';
import { EmployeeService } from '../employee.service';

function readPageSize(value: string | null): EmployeeListQuery['pageSize'] {
  const size = Number(value);
  return size === 25 || size === 50 ? size : 10;
}

@Component({
  selector: 'app-employee-list-page',
  imports: [RouterLink],
  templateUrl: './employee-list.page.html',
  styleUrl: './employee-list.page.scss',
})
export class EmployeeListPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly employeeService = inject(EmployeeService);

  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  protected readonly groups = EMPLOYEE_GROUPS;

  protected readonly query = computed<EmployeeListQuery>(() => {
    const params = this.params();
    const group = params.get('group') ?? '';

    return {
      name: params.get('name') ?? '',
      group: this.groups.some((option) => option === group) ? group : '',
      sortBy: params.get('sortBy') === 'basicSalary' ? 'basicSalary' : 'name',
      sortDirection: params.get('sortDirection') === 'desc' ? 'desc' : 'asc',
      page: Number(params.get('page') ?? '1'),
      pageSize: readPageSize(params.get('pageSize')),
    };
  });

  protected readonly result = computed(() =>
    getEmployeeList(this.employeeService.employees(), this.query()),
  );

  protected readonly notice = signal<{
    action: 'edit' | 'delete';
    username: string;
  } | null>(null);

  protected search(name: string, group: string): void {
    this.updateQuery({ name: name.trim(), group, page: 1 });
  }

  protected sortBy(column: EmployeeListQuery['sortBy']): void {
    const current = this.query();
    const sortDirection =
      current.sortBy === column && current.sortDirection === 'asc'
        ? 'desc'
        : 'asc';

    this.updateQuery({ sortBy: column, sortDirection, page: 1 });
  }

  protected changePage(page: number): void {
    this.updateQuery({ page });
  }

  protected changePageSize(value: string): void {
    this.updateQuery({ pageSize: readPageSize(value), page: 1 });
  }

  protected notify(action: 'edit' | 'delete', username: string): void {
    this.notice.set({ action, username });
  }

  private updateQuery(changes: Partial<EmployeeListQuery>): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: changes,
      queryParamsHandling: 'merge',
    });
  }
}
