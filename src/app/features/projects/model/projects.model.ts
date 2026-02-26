export interface Project {
  id: number;
  name: string;
  status: 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED';
  developer: string;
  startDate: string;
  endDate: string;
  description: string;
  validators: string;
}
