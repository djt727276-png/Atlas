export default interface User {
    id: string;
    username: string;
    emailAddress: string;
    permissions: Set<string>;
    password: string;
    role: string;
    isActive: boolean;
}
