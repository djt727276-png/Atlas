export default class Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    dueDate: Date;

    constructor(id: string, projectId: string, title: string, description: string, dueDate: Date) {
        this.id = id;
        this.projectId = projectId;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
    }
}
