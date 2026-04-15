export interface Course {
  id: number;
  name: string;
  departments?: Array<{ deptId: number; deptName: string }>;
}
