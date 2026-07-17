import jwt from "jsonwebtoken";

import env from "../config/env.js";

export const generateToken = (userId, name) => {
  return jwt.sign(
    {
      id: userId,
      name,
    },
    env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};
