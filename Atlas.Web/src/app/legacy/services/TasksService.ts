import Task from "../models/Task";
import { tasks } from "../data/data";
import { nextId } from "./id";

// ---- Read -------------------------------------------------------------------

export function getAllTasks(): Task[] {
    return tasks;
}

export function getTaskById(id: string): Task | undefined {
    return tasks.find(t => t.id === id);
}

export function getTasksByProject(projectId: string): Task[] {
    return tasks.filter(t => t.projectId === projectId);
}

// ---- Create -----------------------------------------------------------------

export function createTask(projectId: string, title: string, description: string, dueDate: Date): Task {
    const task = new Task(nextId("task", tasks.map(t => t.id)), projectId, title, description, dueDate);
    tasks.push(task);
    return task;
}

// ---- Update -----------------------------------------------------------------

export function updateTask(id: string, changes: Partial<Omit<Task, "id">>): Task | undefined {
    const task = tasks.find(t => t.id === id);
    if (!task) {
        return undefined;
    }
    Object.assign(task, changes);
    return task;
}

// ---- Delete -----------------------------------------------------------------

export function deleteTask(id: string): boolean {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
        return false;
    }
    tasks.splice(index, 1);
    return true;
}

// ---- Display ----------------------------------------------------------------

export function displayTaskDetails(task: Task): void {
    console.log(`Task ${task.id}: ${task.title}`);
    console.log(`  ${task.description}`);
    console.log(`  Project: ${task.projectId} | Due: ${task.dueDate.toDateString()}`);
}
