import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    profession: String!
    dob: String!
    email: String!
  }

  type AuthPayload {
    token: String!
    user: User
  }

  type Query {
    getProfile: User
  }

  type Mutation {
    register(
      name: String!
      email: String!
      profession: String!
      dob: String!
      password: String
    ): AuthPayload

    login(email: String!, password: String!): AuthPayload

    changePassword(
      email: String!
      oldPassword: String!
      newPassword: String!
    ): String

    updateProfile(name: String, profession: String, dob: String): User!

    forgetPassword(email: String!): String!
    resetPassword(email: String!, otp: String!, newPassword: String!): String
  }
`;
