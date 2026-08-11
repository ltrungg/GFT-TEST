import { UserRole } from "@prisma/client";
import { describe, expect, it } from "vitest";
import { hasPermission } from "@/lib/auth/authorization";

describe("role permissions", () => {
  it("keeps customer, freelancer and admin capabilities distinct", () => {
    expect(hasPermission(UserRole.CUSTOMER, "POST_JOB")).toBe(true);
    expect(hasPermission(UserRole.CUSTOMER, "CREATE_PROFILE")).toBe(false);
    expect(hasPermission(UserRole.FREELANCER, "CREATE_PROFILE")).toBe(true);
    expect(hasPermission(UserRole.FREELANCER, "RUN_MATCHING")).toBe(false);
    expect(hasPermission(UserRole.ADMIN, "MANAGE_CATALOG")).toBe(true);
  });
});
