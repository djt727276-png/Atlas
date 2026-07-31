import Department from "./models/Department";
import ExportRequest from "./models/ExportRequest";
import NavigationItem from "./models/NavigationItem";
import User from "./models/User";
import { generateRandomId } from "./services/id";
import { NavigationService } from "./services/NavigationService";
import {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    getProjectManager,
    getProjectWithTasks,
    displayProjectDetails,
} from "./services/ProjectsService";
import {
    getAllTasks,
    createTask,
    updateTask,
    getTasksByProject,
    displayTaskDetails,
} from "./services/TasksService";
import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    usersByIdMap,
    createUserWithPermissions,
    updateUserInMap,
    deleteUserFromMap,
} from "./services/UserService";

const users = getAllUsers();

users.find(user => user.id === "user-5000");

const users2 = usersByIdMap();

const userCache = new Map<string, User>();

function getUserByIdCached(id: string): User | undefined {
    if (userCache.has(id)) {
        return userCache.get(id);
    }
    const user = getUserById(id);
    if (user) {
        userCache.set(id, user);
    }
    return user;
}