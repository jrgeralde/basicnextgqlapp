import { gql } from "graphql-tag";

export const customerTypeDefs = gql`
  type Customer {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    customers: [Customer!]!
    customer(id: ID!): Customer
  }

  type Mutation {
    createCustomer(name: String!, email: String!): Customer!
  }
`;
