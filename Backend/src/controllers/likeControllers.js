import likeModel from "../models/like.model.js";
import postModel from "../models/post.model.js";
import followModel from "../models/follow.model.js";
import jwt from "jsonwebtoken";

async function like(req, res) {
  const decoded = req.user

  const alreadyLiked = await likeModel.findOne({
    post: req.params.id,
    user: decoded.id,
  });

  if (alreadyLiked) {
    return res
      .status(400)
      .json({ message: "you have already liked this post" });
  }

  const like = await likeModel.create({
    post: req.params.id,
    user: decoded.id,
  });

  //increase likeCount of post

  await postModel.findByIdAndUpdate(req.params.id, {
    $inc: { likesCount: 1 },
  });

  return res.status(201).json({ message: "Liked post successfully" });
}

async function unlike(req, res) {
  const decoded = req.user

  const isLiked = await likeModel.findOne({
    post: req.params.id,
    user: decoded.id,
  });

  if (!isLiked) {
    return res.status(400).json({ message: "you have never liked this post" });
  }

  const dislike = await likeModel.findOneAndDelete({
    post: isLiked.post,
    user: isLiked.user,
  });

  //modify likeCount of post

  await postModel.findByIdAndUpdate(isLiked.post, {
    $inc: { likesCount: -1 },
  });

  res.status(200).json({ message: "Post unliked successfully!" });
}

async function getAllLikes(req, res) {
  const { postId } = req.params;
  const { page, limit } = req.query;
  const skip = (page - 1) * limit;

  const decoded = req.user

  let likes = await likeModel
    .find({ post: postId })
    .skip(skip)
    .limit(limit)
    .populate("user", "name username profileImage");

  const likedUserIds = likes.map((like) => like.user._id);

  const following = await followModel.find({
    follower: decoded.id,
    following: { $in: likedUserIds },
  });

  const followers = await followModel.find({
    follower: { $in: likedUserIds },
    following: decoded.id,
  });

  likes = likes.map((like) => {
    const uid = like.user._id.toString();

    return {
      ...like.user._doc,
      isFollowing: following.some((f) => f.following.toString() === uid),
      isFollower: followers.some((f) => f.follower.toString() === uid),
      isSelf: uid === decoded.id,
    };
  });

  res.status(200).json({ message: "likes fetched successfully", likes });
}

export default { like, unlike, getAllLikes };
