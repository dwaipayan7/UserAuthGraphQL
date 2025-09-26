import { config } from "dotenv";
import jwt from "jsonwebtoken";
config();
export const createToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: '7d'
  });
};
