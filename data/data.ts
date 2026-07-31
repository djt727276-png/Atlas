import Project from "../models/Project";
import Task from "../models/Task";
import User from "../models/User";
import ProjectManager from "../models/ProjectManager";

/**
 * In-memory data store for Atlas.
 *
 * These four arrays ARE the database. The services import them directly and
 * mutate them in place (push / splice / find / filter), which is the whole point
 * of the exercise: practising array & data-structure operations.
 *
 * Relationships are linked by ID:
 *   ProjectManager (employeeId) <-- Project.managerId
 *   Project (id)                <-- Task.projectId
 */

// -- Project managers (the employee records a project's manager points at) ----
export const projectManagers: ProjectManager[] = [
    new ProjectManager("Alice Johnson", "alice.johnson@atlas.com", "E001", "Engineering"),
    new ProjectManager("Marcus Lee", "marcus.lee@atlas.com", "E002", "Product"),
    new ProjectManager("Priya Patel", "priya.patel@atlas.com", "E003", "Design"),
    new ProjectManager("Diego Ramirez", "diego.ramirez@atlas.com", "E004", "Engineering"),
    new ProjectManager("Sofia Nowak", "sofia.nowak@atlas.com", "E005", "Operations"),
    new ProjectManager("Tom Becker", "tom.becker@atlas.com", "E006", "Marketing"),
    new ProjectManager("Lena Fischer", "lena.fischer@atlas.com", "E007", "Design"),
];

// -- Users (application accounts; standalone entity, full CRUD) ----------------
export const users: User[] = [
    { id: "user-1", username: "johndoe", emailAddress: "john.doe@atlas.com", permissions: new Set(["read", "write"]), password: "securepassword", role: "Developer", isActive: true },
    { id: "user-2", username: "asmith", emailAddress: "anna.smith@atlas.com", permissions: new Set(["read"]), password: "hunter2", role: "QA", isActive: true },
    { id: "user-3", username: "bwayne", emailAddress: "bruce.wayne@atlas.com", permissions: new Set(["read", "write", "admin"]), password: "batcave", role: "Admin", isActive: true },
    { id: "user-4", username: "ckent", emailAddress: "clark.kent@atlas.com", permissions: new Set(["read", "write"]), password: "dailyplanet", role: "Developer", isActive: false },
    { id: "user-5", username: "dprince", emailAddress: "diana.prince@atlas.com", permissions: new Set(["read", "write"]), password: "themyscira", role: "Designer", isActive: true },
    { id: "user-6", username: "pparker", emailAddress: "peter.parker@atlas.com", permissions: new Set(["read"]), password: "webshooter", role: "Intern", isActive: true },
    { id: "user-7", username: "tstark", emailAddress: "tony.stark@atlas.com", permissions: new Set(["read", "write", "admin"]), password: "jarvis3000", role: "Admin", isActive: true },
    { id: "user-8", username: "nromanoff", emailAddress: "natasha.romanoff@atlas.com", permissions: new Set(["read", "write"]), password: "redroom", role: "QA", isActive: false },
    { id: "user-9", username: "srogers", emailAddress: "steve.rogers@atlas.com", permissions: new Set(["read", "write"]), password: "brooklyn40", role: "Developer", isActive: true },
    { id: "user-10", username: "bbanner", emailAddress: "bruce.banner@atlas.com", permissions: new Set(["read", "write"]), password: "gammaray", role: "Developer", isActive: true },
    { id: "user-11", username: "wmaximoff", emailAddress: "wanda.maximoff@atlas.com", permissions: new Set(["read"]), password: "hexvision", role: "Designer", isActive: true },
    { id: "user-12", username: "svision", emailAddress: "vision@atlas.com", permissions: new Set(["read", "write"]), password: "mindstone", role: "Developer", isActive: false },
    { id: "user-13", username: "sstrange", emailAddress: "stephen.strange@atlas.com", permissions: new Set(["read", "write", "admin"]), password: "sanctum177a", role: "Admin", isActive: true }
];

// -- Projects (each references a manager by employeeId) ------------------------
export const projects: Project[] = [
    { id: "proj-1", name: "Project Alpha", budget: 100000, status: "In Progress", managerId: "E001" },
    { id: "proj-2", name: "Project Beta", budget: 75000, status: "Planning", managerId: "E002" },
    { id: "proj-3", name: "Atlas Mobile", budget: 220000, status: "In Progress", managerId: "E001" },
    { id: "proj-4", name: "Data Migration", budget: 45000, status: "Completed", managerId: "E004" },
    { id: "proj-5", name: "Design System", budget: 60000, status: "In Progress", managerId: "E003" },
    { id: "proj-6", name: "Billing Revamp", budget: 130000, status: "On Hold", managerId: "E005" },
    { id: "proj-7", name: "Marketing Site", budget: 30000, status: "Planning", managerId: "E006" },
    { id: "proj-8", name: "Internal API", budget: 90000, status: "In Progress", managerId: "E004" },
    { id: "proj-9", name: "Security Audit", budget: 55000, status: "Completed", managerId: "E001" },
    { id: "proj-10", name: "Onboarding Flow", budget: 40000, status: "In Progress", managerId: "E003" },
    { id: "proj-11", name: "Analytics Dashboard", budget: 85000, status: "Planning", managerId: "E002" },
    { id: "proj-12", name: "Infra Upgrade", budget: 150000, status: "On Hold", managerId: "E005" },
];

// -- Tasks (each references its project by id) --------------------------------
// Spread unevenly on purpose: some projects have several tasks, some have none
// (e.g. proj-7, proj-12) so relationship helpers get exercised on edge cases.
export const tasks: Task[] = [
    new Task("task-1", "proj-1", "Set up repository", "Initialise the git repo and CI pipeline", new Date("2026-07-10")),
    new Task("task-2", "proj-1", "Design database schema", "Model the core entities and relationships", new Date("2026-07-15")),
    new Task("task-3", "proj-1", "Build auth module", "Implement login and permissions", new Date("2026-07-28")),
    new Task("task-4", "proj-2", "Requirements workshop", "Gather requirements from stakeholders", new Date("2026-07-12")),
    new Task("task-5", "proj-2", "Draft roadmap", "Produce a quarterly delivery roadmap", new Date("2026-07-20")),
    new Task("task-6", "proj-3", "Wireframe screens", "Low-fidelity wireframes for key flows", new Date("2026-07-18")),
    new Task("task-7", "proj-3", "Implement navigation", "Bottom-tab navigation and routing", new Date("2026-08-01")),
    new Task("task-8", "proj-3", "Offline sync", "Cache and sync data when offline", new Date("2026-08-15")),
    new Task("task-9", "proj-4", "Export legacy data", "Dump and validate legacy datasets", new Date("2026-06-20")),
    new Task("task-10", "proj-5", "Define tokens", "Colour, spacing and typography tokens", new Date("2026-07-22")),
    new Task("task-11", "proj-5", "Build component library", "Reusable buttons, inputs and cards", new Date("2026-08-05")),
    new Task("task-12", "proj-6", "Audit billing code", "Review existing billing logic", new Date("2026-07-25")),
    new Task("task-13", "proj-8", "Draft API spec", "OpenAPI definition for internal endpoints", new Date("2026-07-30")),
    new Task("task-14", "proj-8", "Rate limiting", "Add per-client rate limiting", new Date("2026-08-10")),
    new Task("task-15", "proj-9", "Pen test", "Run external penetration tests", new Date("2026-06-15")),
    new Task("task-16", "proj-10", "Welcome checklist", "Interactive first-run checklist", new Date("2026-08-03")),
    new Task("task-17", "proj-11", "Chart prototypes", "Prototype the main analytics charts", new Date("2026-08-12")),
];
