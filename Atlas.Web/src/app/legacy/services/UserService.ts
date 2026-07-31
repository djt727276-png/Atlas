import User from "../models/User";
import { users } from "../data/data";
import { nextId } from "./id";

// ---- Read -------------------------------------------------------------------

export function getAllUsers(): User[] {
    return users;
}

export function getUserById(id: string): User | undefined {
    return users.find(u => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
    return users.find(u => u.emailAddress === email);
}

export function usersByIdMap(): Map<string, User> {
    const userMap = new Map<string, User>();
    for (const user of users) {
        userMap.set(user.id, user);
    }
    return userMap;
}

export function getUserByUsername(username: string): User | undefined {
    return users.find(u => u.username === username);
}

// ---- Create -----------------------------------------------------------------

export function createUser(username: string, email: string, password: string, role: string): User {
    const user: User = {
        id: nextId("user", users.map(u => u.id)),
        username,
        emailAddress: email,
        password,
        role,
        isActive: true,
        permissions: new Set(),
    };
    users.push(user);
    return user;
}

export function createUserWithPermissions(username: string, email: string, password: string, role: string, permissions: string[], usersMap: Map<string, User>): Map<string, User> {
    const user: User = {
        id: nextId("user", Array.from(usersMap.keys())),
        username,
        emailAddress: email,
        password,
        role,
        isActive: true,
        permissions: new Set(permissions),
    };
    usersMap.set(user.id, user);
    return usersMap;
}

// ---- Update -----------------------------------------------------------------

export function updateUser(id: string, changes: Partial<Omit<User, "id">>): User | undefined {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return undefined;
    }
    users[index] = { ...users[index], ...changes };
    return users[index];
}

export function updateUserInMap(id: string, changes: Partial<Omit<User, "id">>, usersMap: Map<string, User>): Map<string, User> {
    const user = usersMap.get(id);
    if (!user) {
        return usersMap;
    }
    const updatedUser = { ...user, ...changes };
    usersMap.set(id, updatedUser);
    return usersMap;
}

// ---- Delete -----------------------------------------------------------------

export function deleteUser(id: string): boolean {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return false;
    }
    users.splice(index, 1);
    return true;
}

export function deleteUserFromMap(id: string, usersMap: Map<string, User>): Map<string, User> {
    usersMap.delete(id);
    return usersMap;
}

// ---- Display ----------------------------------------------------------------

export function displayUserDetails(user: User): void {
    console.log(`Username: ${user.username}`);
    console.log(`Email: ${user.emailAddress}`);
    console.log(`Role: ${user.role}`);
    console.log(`Active: ${user.isActive}`);
}
