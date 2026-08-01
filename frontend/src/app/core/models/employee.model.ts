export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  hireDate: string;
}

export type EmployeeInput = Omit<Employee, 'id'>;
