import { merge } from "lodash";
import { productResolvers } from "./products";
import { customerResolvers } from "./customers";
import { authResolvers } from "./auth";

export const resolvers = merge(productResolvers, customerResolvers, authResolvers);
