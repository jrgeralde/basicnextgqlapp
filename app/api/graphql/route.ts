import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { schema } from "@/graphql/schema";
import { createContext } from "@/graphql/context";

const server = new ApolloServer({ schema });

const handler = startServerAndCreateNextHandler(server, {
  context: async () => createContext(),
});

export { handler as GET, handler as POST };
