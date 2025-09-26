import User from "../models/User.js";
import { createToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

export const resolvers = {
  Query: {
    getProfile: async (_, __, { user }) => {
      if (!user) {
        throw new Error("User not authenticated");
      }

      return await User.findById(user.id);
    },
  },

  Mutation: {
    register: async (_, { name, email, profession, dob, password }) => {
      const existingUser = await User.findOne({ email: email });
      if (existingUser) {
        throw new Error("User already exists");
      }

      const hashedPassword = bcrypt.hashSync(password, 8);

      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        dob,
        profession,
      });

      await newUser.save();
      const token = createToken(newUser);
      return {
        token,
        user: newUser,
      };
    },
  },
};
