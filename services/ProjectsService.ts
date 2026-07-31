import Project from "../models/Project";
import ProjectManager from "../models/ProjectManager";
import { projects, projectManagers } from "../data/data";
import { nextId } from "./id";
import { getTasksByProject, deleteTask } from "./TasksService";

// ---- Read -------------------------------------------------------------------

export function getAllProjects(): Project[] {
    return projects;
}

export function getProjectById(id: string): Project | undefined {
    return projects.find(p => p.id === id);
}

// ---- Create -----------------------------------------------------------------

export function createProject(name: string, budget: number, status: string, managerId: string): Project {
    const project: Project = {
        id: nextId("proj", projects.map(p => p.id)),
        name,
        budget,
        status,
        managerId,
    };
    projects.push(project);
    return project;
}

// ---- Update -----------------------------------------------------------------

export function updateProject(id: string, changes: Partial<Omit<Project, "id">>): Project | undefined {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) {
        return undefined;
    }
    projects[index] = { ...projects[index], ...changes };
    return projects[index];
}

// ---- Delete -----------------------------------------------------------------

/**
 * Deletes a project and cascades to its tasks, so we never leave orphaned tasks
 * pointing at a project that no longer exists.
 */
export function deleteProject(id: string): boolean {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) {
        return false;
    }
    // Cascade: remove every task that belongs to this project first.
    for (const task of getTasksByProject(id)) {
        deleteTask(task.id);
    }
    projects.splice(index, 1);
    return true;
}

// ---- Relationships ----------------------------------------------------------

export function getProjectManager(projectId: string): ProjectManager | undefined {
    const project = getProjectById(projectId);
    if (!project) {
        return undefined;
    }
    return projectManagers.find(m => m.employeeId === project.managerId);
}

/**
 * Returns a copy of the project with its `tasks` populated from the tasks store.
 * `Task.projectId` is the source of truth; this just resolves the relationship.
 */
export function getProjectWithTasks(projectId: string): Project | undefined {
    const project = getProjectById(projectId);
    if (!project) {
        return undefined;
    }
    return { ...project, tasks: getTasksByProject(projectId) };
}

// ---- Display ----------------------------------------------------------------

export function displayProjectDetails(project: Project): void {
    try {
        const manager = projectManagers.find(m => m.employeeId === project.managerId);
        const tasks = getTasksByProject(project.id);

        console.log(`Project ${project.id}: ${project.name}`);
        console.log(`Budget: ${project.budget}`);
        console.log(`Status: ${project.status}`);
        console.log(`Manager: ${manager ? manager.name : "(unassigned)"}`);
        if (tasks.length > 0) {
            console.log("Tasks:");
            tasks.forEach((task, index) => {
                console.log(`  Task ${index + 1}: ${task.title} - ${task.description} (Due: ${task.dueDate.toDateString()})`);
            });
        } else {
            console.log("No tasks assigned.");
        }
    } catch (error) {
        console.error("Error displaying project details:", error);
    }
}
