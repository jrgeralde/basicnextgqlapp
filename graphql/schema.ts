import { makeExecutableSchema } from "@graphql-tools/schema";
import { mergeTypeDefs } from "@graphql-tools/merge";

import { productTypeDefs } from "./typeDefs/products";
import { customerTypeDefs } from "./typeDefs/customers";
import { authTypeDefs } from "./typeDefs/auth";
import { resolvers } from "./resolvers";

const typeDefs = mergeTypeDefs([productTypeDefs, customerTypeDefs, authTypeDefs]);

export const schema = makeExecutableSchema({ typeDefs, resolvers });
