import Department from "../models/Department";

export class NavigationService {
    private navigationHistory: string[] = [];

    constructor() {}

    public navigateTo(page: string) {
        this.navigationHistory.push(page);
    }

    public goBack() {
        this.navigationHistory.pop();
    }

    public getLastVisitedPage(): string | undefined {
        return this.navigationHistory[this.navigationHistory.length - 1];
    }

    //read 
    public displayDepartments(departments: Department): void {
        const displayDepartment = (dept: Department, indent: string = "") => {
            console.log(`${indent}- ${dept.name} (Manager ID: ${dept.managerId})`);
            dept.children.forEach(child => displayDepartment(child, indent + "  "));
        };
        displayDepartment(departments);
    }

    public findDepartmentByName(department: Department, name: string): Department | undefined {
        if (department.name === name) {
            return department;
        }

        for (const child of department.children) {
            const found = this.findDepartmentByName(child, name);
            if (found) {
                return found;
            }
        }
        return undefined;
    }
}