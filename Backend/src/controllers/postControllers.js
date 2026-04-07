import dotenv from "dotenv";
import postModel from "../models/post.model.js";

import ImageKit, { toFile } from "@imagekit/nodejs";
import likeModel from "../models/like.model.js";
import followModel from "../models/follow.model.js";

dotenv.config();

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPost(req, res) {
  const decoded = req.user

  const { caption } = req.body;

  const response = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "test",
  });

  const post = await postModel.create({
    media_url: response.url,
    caption,
    user: decoded.id,
  });

  res.status(201).json({
    message: "post created successfully!",
    post,
  });
}

async function getPost(req, res) {
  const decoded = req.user

  const post = await postModel
    .findById(req.params.postId)
    .populate("user", "name username profileImage");

  const isLiked = await likeModel.findOne({
    user: decoded.id,
    post: req.params.postId,
  });

  const isFollowing = await followModel.findOne({
    follower: decoded.id,
    following: post.user._id,
  });

  res.status(200).json({
    message: "fetched successfully",
    post: { ...post._doc, isLiked: !isLiked ? false : true, isFollowing: !isFollowing?false:true, isSelf: post.user._id.toString() === decoded.id },
  });
}

async function getFeed(req, res) {
  const userId = req.user.id

  const posts = await Promise.all((await postModel.find().sort({createdAt: -1}).populate("user", "name username profileImage").lean()).map(async (post)=>{
    const isLiked = await likeModel.findOne({
      user: userId,
      post: post._id
    })

    const isFollowing = await followModel.findOne({follower: userId, following: post.user._id})

    post.isLiked = !!isLiked
    post.isFollowing = !!isFollowing
    post.isSelf = userId == post.user._id

    return post
  }))
  console.log(posts)

  console.log(posts)

  res.status(200).json(posts)
}

export default { createPost, getPost, getFeed };
