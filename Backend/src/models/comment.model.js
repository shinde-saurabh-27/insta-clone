import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "posts",
  },
  comment: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users"
  },
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "comments",
    default: null
  },
}, {timestamps: true});

const commentModel = mongoose.model("comments", commentSchema);

export default commentModel;
