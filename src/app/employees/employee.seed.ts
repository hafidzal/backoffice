import type { Employee } from './employee.model';

export const EMPLOYEE_GROUPS = [
  'Finance',
  'Operations',
  'Human Resources',
  'Engineering',
  'Marketing',
  'Sales',
  'Customer Support',
  'Legal',
  'Procurement',
  'Risk Management',
] as const;

const EMPLOYEE_NAMES = [
  ['Dewi', 'Pratama'],
  ['Raka', 'Putra'],
  ['Nadia', 'Lestari'],
  ['Bima', 'Saputra'],
  ['Sinta', 'Wulandari'],
  ['Arif', 'Hidayat'],
  ['Maya', 'Permata'],
  ['Fajar', 'Nugroho'],
  ['Rani', 'Anjani'],
  ['Dimas', 'Santoso'],
] as const;

export function createEmployeeSeed(): Employee[] {
  return EMPLOYEE_NAMES.flatMap(([firstName, lastName], nameIndex) =>
    EMPLOYEE_GROUPS.map((group, groupIndex): Employee => {
      const sequence = nameIndex * EMPLOYEE_GROUPS.length + groupIndex + 1;
      const account = `employee${String(sequence).padStart(3, '0')}`;

      return {
        id: String(sequence),
        username: account,
        firstName,
        lastName,
        email: `${account}@example.com`,
        birthDate: `${1985 + nameIndex}-07-12T09:00`,
        basicSalary: 4_500_000 + ((sequence * 17) % 100) * 125_000,
        status: (nameIndex + groupIndex) % 5 === 0 ? 'Inactive' : 'Active',
        group,
        description: '2024-01-15T08:00',
      };
    }),
  );
}