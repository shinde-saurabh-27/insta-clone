import express from "express"
import postControllers from "../controllers/postControllers.js"
import multer from "multer"
import likeControllers from "../controllers/likeControllers.js"
import commentControllers from "../controllers/commentControllers.js"
import verifyUser from "../middlewares/authMiddleware.js"

const upload = multer({storage: multer.memoryStorage()})

const postRouter = express.Router()

//create post
postRouter.post("/", verifyUser, upload.single("image"), postControllers.createPost)

//get single post details
postRouter.get("/:postId", verifyUser, postControllers.getPost)

//like a post
postRouter.post("/:id/like", verifyUser, likeControllers.like)

//unlike a post
postRouter.delete("/:id/unlike", verifyUser, likeControllers.unlike)

//comment on a post 
postRouter.post("/:postId/comment", verifyUser, commentControllers.comment)

//reply to a comment
postRouter.post("/:postId/reply/:commentId", verifyUser, commentControllers.comment)

//delete a comment
postRouter.delete("/:postId/comment/:commentId", verifyUser, commentControllers.deleteComment)

//get all comments
postRouter.get("/:postId/comments", verifyUser, commentControllers.getAllComments)

//get all likes
postRouter.get("/:postId/likes", verifyUser, likeControllers.getAllLikes)

//get feed
postRouter.get("/home/feed", verifyUser, postControllers.getFeed)

export default postRouter