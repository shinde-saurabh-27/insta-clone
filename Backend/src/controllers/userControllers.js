import followModel from "../models/follow.model.js";
import postModel from "../models/post.model.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

async function getUserProfile(req, res) {
  const decoded = req.user

  //get the user

  const user = await userModel.findOne({ username: req.params.username });

  if (!user) {
    res.status(404).json({ message: "User not found!" });
  }

  //get the relation

  const relation = await followModel.findOne({
    follower: decoded.id,
    following: user._id,
  });

  const relationship = !relation ? false : true;

  //get postcount

  const postCount = await postModel.countDocuments({ user: user._id });

  //get preview posts

  const posts = await postModel
    .find({ user: user._id })
    .sort({ createdAt: -1 })
    .limit(9)
    .select("media_url likesCount commentsCount _id");

  res.status(200).json({
    message: "userdata fetched successfully",
    user: {
      name: user.name,
      username: user.username,
      bio: user.bio,
      id: user._id,
      profileImage: user.profileImage
    },
    counts: {
      posts: postCount,
      followers: user.followersCount,
      following: user.followingCount,
    },
    relationship: {
      isFollowing: relationship,
      isSelf: decoded.id == user._id,
    },
    previewPosts: {
      posts,
    },
  });
}

async function getAllFollowers(req, res) {
  const { page, limit } = req.query;
  const skip = (page - 1) * limit;
  const decoded = req.user

  let followers = await followModel
    .find({ following: req.params.id })
    .skip(skip)
    .limit(limit)
    .populate("follower", "name username profileImage")
    .sort({ createdAt: -1 });

  const followerIds = followers.map((f) => f.follower._id);

  const myFollowing = await followModel.find({
    follower: decoded.id,
    following: { $in: followerIds },
  });
  const myFollowers = await followModel.find({
    follower: { $in: followerIds },
    following: decoded.id,
  });

  followers = followers.map((flwr) => {
    const uid = flwr.follower._id.toString();

    return {
      ...flwr.follower._doc,
      isFollowing: myFollowing.some((f) => f.following.toString() === uid),
      isFollower: myFollowers.some((f) => f.follower.toString() === uid),
      isSelf: uid === decoded.id,
    };
  });

  res
    .status(200)
    .json({ message: "followers fetched successfully", followers });
}

async function getAllFollowing(req, res) {
  const { page, limit } = req.query;
  const skip = (page - 1) * limit;
  const decoded = req.user

  let following = await followModel
    .find({ follower: req.params.id })
    .skip(skip)
    .limit(limit)
    .populate("following", "name username profileImage")
    .sort({ createdAt: -1 });

  const followingIds = following.map((f) => f.following._id);

  const myFollowing = await followModel.find({
    follower: decoded.id,
    following: { $in: followingIds },
  });
  const myFollowers = await followModel.find({
    follower: { $in: followingIds },
    following: decoded.id,
  });

  following = following.map((flwg) => {
    const uid = flwg.following._id.toString();

    return {
      ...flwg.following._doc,
      isFollowing: myFollowing.some((f) => f.following.toString() === uid),
      isFollower: myFollowers.some((f) => f.follower.toString() === uid),
      isSelf: uid === decoded.id,
    };
  });

  res
    .status(200)
    .json({ message: "followers fetched successfully", following });
}

async function getAllPosts(req, res) {
  const { page, limit } = req.query;
  const skip = (page - 1) * limit;

  const posts = await postModel.find({user: req.params.id}).skip(skip).limit(limit).select("media_url likesCount commentsCount")

  res.status(200).json({message: "posts fetched successfully", posts})
}

export default { getUserProfile, getAllFollowers, getAllFollowing, getAllPosts };
