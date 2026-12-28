import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../../config.js";
import User from "../../models/User.js";
import { LoginRequestBody } from "../../types/auth.js";

export const postLogin = async (
  req: Request<{}, {}, LoginRequestBody>,
  res: Response,
): Promise<Response> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (user && (await bcrypt.compare(password, user.password!))) {
      const token = jwt.sign(
        {
          userId: user._id,
          email: user.email,
        },
        config.tokenKey,
        {
          expiresIn: "8h",
        },
      );
      return res.status(200).json({
        userDetails: {
          email: user.email,
          token,
          username: user.username,
        },
      });
    }
    return res.status(400).send("Invalid credentials. Please try again.");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Something went wrong. Please try again.");
  }
};
