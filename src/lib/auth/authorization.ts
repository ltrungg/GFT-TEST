import { UserRole } from "@prisma/client";
import { redirect } from "next/navigation";
import { getCurrentUser, type AuthenticatedUser } from "@/lib/auth/session";

export type Permission =
  | "POST_JOB"
  | "CREATE_PROFILE"
  | "VIEW_ALL_JOBS"
  | "VIEW_ALL_PROFILES"
  | "RUN_MATCHING"
  | "MANAGE_CATALOG";

const permissions: Record<UserRole, readonly Permission[]> = {
  ADMIN: [
    "POST_JOB",
    "CREATE_PROFILE",
    "VIEW_ALL_JOBS",
    "VIEW_ALL_PROFILES",
    "RUN_MATCHING",
    "MANAGE_CATALOG"
  ],
  CUSTOMER: ["POST_JOB", "VIEW_ALL_PROFILES", "RUN_MATCHING"],
  FREELANCER: ["CREATE_PROFILE"]
};

export const roleLabels: Record<UserRole, string> = {
  ADMIN: "Admin",
  CUSTOMER: "Customer",
  FREELANCER: "Freelancer"
};

export function hasPermission(
  role: UserRole,
  permission: Permission
): boolean {
  return permissions[role].includes(permission);
}

export async function requireUser(nextPath = "/dashboard"): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return user;
}

export async function requireRole(
  roles: readonly UserRole[],
  nextPath: string
): Promise<AuthenticatedUser> {
  const user = await requireUser(nextPath);
  if (!roles.includes(user.role as UserRole)) {
    redirect(`/dashboard?error=forbidden`);
  }
  return user;
}

export async function requirePermission(
  permission: Permission,
  nextPath: string
): Promise<AuthenticatedUser> {
  const user = await requireUser(nextPath);
  if (!hasPermission(user.role as UserRole, permission)) {
    redirect(`/dashboard?error=forbidden`);
  }
  return user;
}
