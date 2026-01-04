import { query } from "@/lib/db";
import { auth } from "@/lib/auth";
import { cookies } from "next/headers";

export const authResolvers = {
  Query: {
    me: async (_: any, __: any, ctx: any) => {
      // Return the logged-in user from context
      const user = ctx.user;
      if (!user) return null;

      // Fetch roles for the user
      const rolesRows = await query(
        `SELECT r.id
         FROM usersroles ur
         JOIN roles r ON ur."roleId" = r.id
         WHERE ur."userId" = $1`,
        [user.id]
      );

      return {
        ...user,
        roles: rolesRows.map(r => r.id),
      };
    },
  },

  Mutation: {
    signIn: async (_: any, { email, password }: any) => {
      // 1️⃣ Authenticate with Better Auth
      const result = await auth.api.signInEmail({
        body: { email, password }
      });

      if (!result || !result.user) {
        throw new Error("Authentication failed");
      }

      const userId = result.user.id;

      // 2️⃣ Fetch user details (excluding password)
      // We query for profile fields that might not be in the default session user object
      const userRows = await query(
        `SELECT id, email, name, fullname, image, birthdate, gender
         FROM users
         WHERE id = $1`,
        [userId]
      );

      const user = userRows[0];
      if (!user) throw new Error("User not found after login");

      // 3️⃣ Fetch user roles
      const rolesRows = await query(
        `SELECT r.id
         FROM usersroles ur
         JOIN roles r ON ur."roleId" = r.id
         WHERE ur."userId" = $1`,
        [userId]
      );

      // 4️⃣ Return user info and roles
      return {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          fullname: user.fullname,
          image: user.image,
          birthdate: user.birthdate?.toISOString(),
          gender: user.gender,
          roles: rolesRows.map(r => r.id),
        },
      };
    },
  },
};
