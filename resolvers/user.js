import User from "../models/User.js";
import { createToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";
import sendOtpToMail from "../utils/sendOtpToMail.js";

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

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });

      if (!user) {
        throw new Error("User not found!");
      }

      const isValidatePassword = bcrypt.compareSync(password, user.password);
      if (!isValidatePassword) {
        throw new Error("User credentials does not match!");
      }

      const token = createToken(user);
      return { token, user };
    },
    changePassword: async (_, { email, oldPassword, newPassword }) => {
      const user = await User.findOne({ email });

      if (!user) {
        throw new Error("User not found!");
      }

      const isValidatePassword = bcrypt.compareSync(oldPassword, user.password);
      if (!isValidatePassword) {
        throw new Error("Old password is not correct");
      }

      const newPass = await bcrypt.hash(newPassword, 8);

      user.password = newPass;
      await user.save();

      return "Password changed sucessfully";
    },

    updateProfile: async (_, { name, profession, dob }, { user }) => {
      if (!user) {
        throw new Error("User not authenticated");
      }

      const existingUser = await User.findByIdAndUpdate(
        user.id,
        { name, profession, dob },
        { new: true }
      );

      return existingUser;
    },

    forgetPassword: async (_, { email }) => {
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        throw new Error("User not found");
      }

      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      existingUser.otp = otp;
      existingUser.otpExpires = Date.now() + 360000;

      await existingUser.save();

      sendOtpToMail(existingUser.email, otp);
      return "OTP send to your mail"
    },
  },
};
