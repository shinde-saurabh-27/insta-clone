import followModel from "../models/follow.model.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

async function follow(req, res) {
  const decoded = req.user

  if (decoded.id === req.params.id) {
    return res.status(400).json({ message: "You cant follow yourself" });
  }

  const alreadyFollowing = await followModel.findOne({
    follower: decoded.id,
    following: req.params.id,
  });

  if (alreadyFollowing) {
    return res.status(400).json({ message: "Already following!" });
  }

  const follow = await followModel.create({
    follower: decoded.id,
    following: req.params.id,
  });

  //update follow & following count

  await userModel.findByIdAndUpdate(req.params.id, {
    $inc: { followersCount: 1 },
  });

  await userModel.findByIdAndUpdate(decoded.id, {
    $inc: { followingCount: 1 },
  });

  res.status(201).json({
    messagge: "follow request successful!",
    follow,
  });
}

async function unfollow(req, res) {
  const decoded = req.user

  if (decoded.id === req.params.id) {
    return res.status(400).json({ message: "You cant unfollow yourself" });
  }

  const unfollow = await followModel.findOneAndDelete({
    following: req.params.id,
    follower: decoded.id,
  });

  if (!unfollow) {
    return res
      .status(400)
      .json({ message: "you are not following this account" });
  }

  await userModel.findByIdAndUpdate(decoded.id, {
    $inc: { followingCount: -1 },
  });

  await userModel.findByIdAndUpdate(req.params.id, {
    $inc: { followersCount: -1 },
  });

  return res.status(200).json({ message: "unfollowed successfully!" });
}

async function removeFollower(req, res) {
  const decoded = req.user

  const remove = await followModel.findOneAndDelete({follower: req.params.id, following: decoded.id})

  if (!remove) {
    return res.status(400).json({message: "already not a follower"})
  }

  await userModel.findByIdAndUpdate(req.params.id, {
    $inc: {followingCount: -1}
  })

  await userModel.findByIdAndUpdate(decoded.id, {
    $inc: {followersCount: -1}
  })

  return res.status(200).json("removed follower seccessfully!")
}

export default { follow, unfollow, removeFollower };
