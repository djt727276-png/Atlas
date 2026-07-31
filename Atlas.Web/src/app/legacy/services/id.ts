/**
 * Generate the next sequential ID for an entity, e.g. nextId("task", ["task-1", "task-2"])
 * returns "task-3". Based on the highest existing numeric suffix (not the array
 * length) so IDs stay unique even after items are deleted from the middle.
 */
export function nextId(prefix: string, existingIds: string[]): string {
    let max = 0;
    for (const id of existingIds) {
        const suffix = Number(id.split("-").pop());
        if (!Number.isNaN(suffix) && suffix > max) {
            max = suffix;
        }
    }
    return `${prefix}-${max + 1}`;
}

export function generateRandomId(prefix: string): string {
    const randomPart = Math.random().toString(36).substring(2, 10); // Generate a random string of 8 characters
    return `${prefix}-${randomPart}`;
}