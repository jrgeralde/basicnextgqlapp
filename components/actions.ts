"use server";

import { query } from "@/lib/db";

export async function getUserRoles(userId: string) {
  const rows = await query(
    `SELECT r.id
     FROM usersroles ur
     JOIN roles r ON ur."roleId" = r.id
     WHERE ur."userId" = $1`,
    [userId]
  );
  return rows.map((r: any) => r.id);
}
