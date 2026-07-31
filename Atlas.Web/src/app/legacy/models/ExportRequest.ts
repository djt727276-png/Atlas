export default interface ExportRequest {
    id: string;
    reportName: string;
    requestedBy: string;
    requestedAt: Date;
    status: "pending" | "in_progress" | "completed" | "failed";
    completedAt?: Date;
}