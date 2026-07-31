export default interface Permissions {
    id: string;
    name: string;
    description?: string;
    level: "read" | "write" | "admin";
}