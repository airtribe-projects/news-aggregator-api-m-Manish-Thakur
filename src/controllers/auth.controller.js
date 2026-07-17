import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { generateToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res, next) => {
  const validatedData = registerSchema.parse(req.body);

  const { name, email, password } = validatedData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return next(new ApiError(409, "User already exists"));
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    success: true,
      message: "User registered successfully. Please log in.",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    },
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const validatedData = loginSchema.parse(req.body);

  const { email, password } = validatedData;

  const user = await User.findOne({ email });

  if (!user) {
    return next(new ApiError(401, "Invalid email or password"));
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    return next(new ApiError(401, "Invalid email or password"));
  }

  const token = generateToken(user._id, user.name);

  res.json({
    success: true,
    message: "Login successful",
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    },
  });
});
