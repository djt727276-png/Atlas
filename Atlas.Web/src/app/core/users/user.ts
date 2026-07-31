/**
 * Client-side view of a user, mirroring the Atlas API's `UserResponse` DTO
 * exactly. ASP.NET Core serializes with its default camelCase policy, and the
 * `UserStatus` enum is serialized as its integer value (no string-enum
 * converter is configured on the API), so `status` is a number here.
 *
 * This is a distinct type from the legacy in-memory `User` under
 * `src/app/legacy/models` — that one models the earlier TypeScript exercise and
 * does NOT match the persisted API contract.
 */
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  department: string | null;
  status: number;
  roles: readonly string[];
  createdAtUtc: string;
  updatedAtUtc: string | null;
}

/** Integer values the API uses for `UserStatus` (see Atlas.Core.Enums.UserStatus). */
export const USER_STATUS_LABELS: Readonly<Record<number, string>> = {
  1: 'Active',
  2: 'Inactive',
  3: 'Locked',
};
