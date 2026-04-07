import express from "express"
import userControllers from "../controllers/userControllers.js"
import followControllers from "../controllers/followControllers.js"

import verifyUser from "../middlewares/authMiddleware.js"

const userRouter = express.Router()

userRouter.get("/:username", verifyUser, userControllers.getUserProfile)

userRouter.get("/:id/followers", verifyUser, userControllers.getAllFollowers)

userRouter.get("/:id/following", verifyUser, userControllers.getAllFollowing)

userRouter.get("/:id/posts", verifyUser, userControllers.getAllPosts)

userRouter.post("/:id/follow", verifyUser, followControllers.follow)

userRouter.delete("/:id/unfollow", verifyUser, followControllers.unfollow)

userRouter.delete("/:id/remove", verifyUser, followControllers.removeFollower)

export default userRouter