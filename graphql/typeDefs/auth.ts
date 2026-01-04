import { gql } from "graphql-tag";

export const authTypeDefs = gql`
  # User type matches Better Auth tables
  type User {
    id: ID!
    name: String
    fullname: String
    email: String!
    image: String
    birthdate: String
    gender: String
    roles: [String!]  # Populated from usersroles table
  }

  # Payload returned after sign-in
  type AuthPayload {
    user: User!
  }

  # Authentication mutations
  type Mutation {
    signIn(email: String!, password: String!): AuthPayload!
  }

  # Current logged-in user
  type Query {
    me: User
  }
`;
