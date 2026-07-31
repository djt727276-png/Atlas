import Task from "./Task";

export default interface Project {
    id: string;
    name: string;
    budget: number;
    status: string;
    managerId: string;
    tasks?: Task[];
}
