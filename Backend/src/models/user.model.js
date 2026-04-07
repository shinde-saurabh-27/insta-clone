import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  username: {
    type: String,
    unique: [true, "username already exists"],
    required: true,
    index: true
  },
  email: {
    type: String,
    unique: [true, "email already exists"],
    required: true,
    index: true
  },
  password: {
    type: String,
    required: true,
  },
  followersCount: {
    type: Number,
    default: 0
  },
  followingCount: {
    type: Number,
    default: 0
  },
  bio: String,
  profileImage: {
    type: String,
    default: "https://ik.imagekit.io/saurabhshinde27/user_img.webp",
  },
});

const userModel = mongoose.model("users", userSchema);

export default userModel;
