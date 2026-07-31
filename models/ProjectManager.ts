import Employee from '../Employee';

export default class ProjectManager extends Employee {
    department: string;
    
    constructor(name: string, email: string, employeeId: string, department: string) {
        super(name, email, employeeId);
        this.department = department;
    }
}