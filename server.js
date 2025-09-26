import { ApolloServer } from "apollo-server-express";
import { config } from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { typeDefs } from "./typedefs/user.js";
import { resolvers } from "./resolvers/user.js";
config();
import jwt from "jsonwebtoken";
const app = express();

//mongodb connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((e) => {
    console.log("Database connection error: ", e);
  });

//apollo server
const getUserFromToken = (token) => {
  try {
    if (token) {
      return jwt.verify(token, process.env.JWT_SECRET_KEY);
    }
    return null;
  } catch (error) {
    return null;
  }
};

const server = new ApolloServer({
  typeDefs: [typeDefs],
  resolvers: [resolvers],
  context: ({ req }) => {
    const token = req.headers.authorization || "";
    const user = getUserFromToken(token.replace("Bearer ", ""));
    return { user };
  },
});

//server start
server.start().then(() => {
  server.applyMiddleware({ app });
  app.listen(4000, () => {
    console.log("Server is running on 4000");
  });
});
