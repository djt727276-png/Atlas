export default interface Department {
    id: string;
    name: string;
    managerId: string;
    children: Department[];
}