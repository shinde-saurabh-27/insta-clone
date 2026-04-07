import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function register(req, res) {
  const { name, username, email, password, bio, profileImage } = req.body;

  const userAlreadyExists = await userModel.findOne({
    $or: [{ email: email }, { username: username }],
  });

  if (userAlreadyExists) {
    return res.status(409).json({
      message:
        "user allready exists with this " +
        (userAlreadyExists.email === email ? "email" : "username"),
    });
  }

  const user = await userModel.create({
    name,
    username,
    email,
    password: await bcrypt.hash(password, 10),
    bio,
    profileImage,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "user registered successfully",
    user: {
      name: user.name,
      _id: user._id,
      username: user.username,
      bio: user.bio,
      profileImage: user.profileImage,
      token
    },
  });
}

async function login(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ username: username }, { email: email }],
  });

  if (!user) {
    return res.status(404).json({
      message: "user not found!",
    });
  }

  const passMatched = await bcrypt.compare(password, user.password);

  if (!passMatched) {
    return res.status(401).json({
      message: "invalid password!",
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(200).json({
    message: "user logged in successfully!",
    user: {
      name: user.name,
      _id: user._id,
      username: user.username,
      bio: user.bio,
      profileImage: user.profileImage,
      token
    },
  });
}

async function logout(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorised request" });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Unauthorised request" });
  }

  res.clearCookie("token");

  res.status(200).json({ message: "user logged out successfully" });
}

async function getMe(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorised request" });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Unauthorised request" });
  }

  const user = await userModel.findById(decoded.id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json({message: "user data fetched successfully", user: {
    name: user.name,
    username: user.username,
    bio: user.bio,
    profileImage: user.profileImage
  }})
}

export default { register, login, logout, getMe };
