import mongoose from "mongoose";

const followSchema = new mongoose.Schema({
    following: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        index: true
    },
    follower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        index: true
    }
})

followSchema.index({ follower: 1, following: 1 }, { unique: true });

const followModel = mongoose.model("follows", followSchema)

export default followModel