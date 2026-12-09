import type { Employee } from '../employee.model';

export interface EmployeeListQuery {
  name: string;
  group: string;
  sortBy: 'name' | 'basicSalary';
  sortDirection: 'asc' | 'desc';
  page: number;
  pageSize: 10 | 25 | 50;
}

const nameCollator = new Intl.Collator('id-ID', { sensitivity: 'base' });

function fullName(employee: Readonly<Employee>): string {
  return `${employee.firstName} ${employee.lastName}`;
}

export function getEmployeeList(
  employees: readonly Readonly<Employee>[],
  query: EmployeeListQuery,
) {
  const searchName = query.name.trim().toLocaleLowerCase('id-ID');

  const matches = employees.filter((employee) => {
    const matchesName = fullName(employee)
      .toLocaleLowerCase('id-ID')
      .includes(searchName);
    const matchesGroup = query.group === '' || employee.group === query.group;

    return matchesName && matchesGroup;
  });

  const direction = query.sortDirection === 'asc' ? 1 : -1;

  matches.sort((left, right) => {
    const comparison = query.sortBy === 'basicSalary'
      ? left.basicSalary - right.basicSalary
      : nameCollator.compare(fullName(left), fullName(right));

    return comparison * direction;
  });

  const total = matches.length;
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const requestedPage = Number.isSafeInteger(query.page) ? query.page : 1;
  const page = Math.min(Math.max(requestedPage, 1), totalPages);
  const start = (page - 1) * query.pageSize;

  return {
    rows: matches.slice(start, start + query.pageSize),
    total,
    totalPages,
    page,
  };
}
