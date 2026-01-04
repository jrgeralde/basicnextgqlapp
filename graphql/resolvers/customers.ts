import { query } from "@/lib/db";

export const customerResolvers = {
  Query: {
    customers: async (_: any, __: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      return query("SELECT id, name, email FROM customers");
    },
    customer: async (_: any, { id }: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      const rows = await query("SELECT id, name, email FROM customers WHERE id = $1", [id]);
      return rows[0] || null;
    },
  },
  Mutation: {
    createCustomer: async (_: any, { name, email }: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      const rows = await query(
        "INSERT INTO customers (name, email) VALUES ($1, $2) RETURNING id, name, email",
        [name, email]
      );
      return rows[0];
    },
  },
};
