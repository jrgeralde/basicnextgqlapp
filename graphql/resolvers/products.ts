import { query } from "@/lib/db";

export const productResolvers = {
  Query: {
    products: async (_: any, __: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      return query("SELECT id, name, price FROM products");
    },
    product: async (_: any, { id }: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      const rows = await query("SELECT id, name, price FROM products WHERE id = $1", [id]);
      return rows[0] || null;
    },
  },
  Mutation: {
    createProduct: async (_: any, { name, price }: any, ctx: any) => {
      if (!ctx.user) throw new Error("Unauthorized");
      const rows = await query(
        "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING id, name, price",
        [name, price]
      );
      return rows[0];
    },
  },
};
