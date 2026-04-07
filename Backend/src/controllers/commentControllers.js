import jwt from "jsonwebtoken";
import commentModel from "../models/comment.model.js";
import postModel from "../models/post.model.js";

async function comment(req, res) {
  const decoded = req.user

  const { postId, commentId } = req.params;

  const cmt = await commentModel.create({
    user: decoded.id,
    postId: postId,
    comment: req.body.comment,
    parentComment: commentId,
  });

  await postModel.findByIdAndUpdate(postId, {
    $inc: { commentsCount: 1 },
  });

  res
    .status(201)
    .json({ message: "comment added successfully!", comment: cmt.comment });
}

async function deleteComment(req, res) {

  const { postId, commentId } = req.params;

  const deletedComment = await commentModel.findByIdAndDelete(commentId);

  if (!deletedComment) {
    return res.status(404).json({ message: "Comment not found!" });
  }

  await postModel.findByIdAndUpdate(postId, {
    $inc: { commentsCount: -1 },
  });

  return res.status(200).json({
    message: "comment deleted successfully!",
    comment: deletedComment.comment,
  });
}

async function getAllComments(req, res) {
  const { postId } = req.params;
  const { page, limit } = req.query;
  const skip = (page - 1) * limit;

  const postDetails = await postModel.findById(postId).populate("user", "username profileImage _id").select("caption createdAt user")


  const comments = await commentModel
    .find({ postId, parentComment: null })
    .skip(skip)
    .limit(limit)
    .populate("user", "username profileImage")
    .sort({ createdAt: -1 });

  const commentsWithReplies = await Promise.all(
    comments.map(async (comment) => {
      const replies = await commentModel
        .find({ parentComment: comment._id })
        .populate("user", "username profileImage");

      return {
        ...comment._doc,
        replies,
      };
    }),
  );

  res.status(200).json({postDetails,commentsWithReplies});
}

export default { comment, deleteComment, getAllComments };
