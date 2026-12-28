import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../../config.js";
import Channel from "../../models/Channel.js";
import User from "../../models/User.js";
import { SignupRequestBody } from "../../types/auth.js";

export const postSignup = async (
  req: Request<{}, {}, SignupRequestBody>,
  res: Response,
): Promise<Response> => {
  try {
    const { username, email, password } = req.body;
    const userExists = await User.exists({ email });

    if (userExists) {
      return res.status(409).send("Email already exists.");
    }

    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password: await bcrypt.hash(password, 10),
      channel: (await Channel.create({}))._id,
    });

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

    return res.status(201).json({
      userDetails: {
        email: user.email,
        token,
        username: user.username,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Please try again.");
  }
};
