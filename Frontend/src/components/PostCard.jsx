import React, { useState } from "react";
import { Link } from "react-router-dom";

import { like, unlike } from "../services/likeServices";

import FollowButton from "../components/FollowButton";

const PostCard = ({ post, followStatus=true }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likesCount);

  async function handleLike() {
    if (liked) {
      await unlike(post._id);
      setLikes(likes - 1);
    } else {
      await like(post._id);
      setLikes(likes + 1);
    }
    setLiked(!liked);
  }

  return (
    <div className="w-full">
      <div className="w-full px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Link className="flex items-center gap-2" to={`/profile/${post.user.username}`}>
          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
            <img
              className="w-full h-full object-center object-cover"
              src={post.user.profileImage}
              alt="dp"
            />
          </div>
          <p className="font-bold">{post.user.username}</p>
          </Link>
          {(!post.isSelf && followStatus) && (
            <>
              <span> • </span>
              <FollowButton
                followingFalseStyles={
                  "shrink-0 font-bold text-sm text-[#729bde] bg-transparent"
                }
                followingTrueStyles={
                  "shrink-0 px-3 py-1 font-bold text-sm text-white border border-white rounded-lg"
                }
                userId={post.user._id}
                isFollowing={post.isFollowing}
                isFollower={false}
              />
            </>
          )}
        </div>
        <span>
          <svg
            aria-label="More options"
            fill="white"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>More options</title>
            <circle cx="12" cy="12" r="1.5"></circle>
            <circle cx="6" cy="12" r="1.5"></circle>
            <circle cx="18" cy="12" r="1.5"></circle>
          </svg>
        </span>
      </div>

      <div className="w-full bg-black rounded overflow-hidden">
        <img
          className="w-full h-auto max-h-126 object-contain object-center"
          src={post.media_url}
          alt="post"
        />
      </div>

      <div className="w-full px-4 pt-4 flex justify-between items-center">
        <div className="flex gap-4">
          <div className="flex gap-2">
            <span className="active:scale-90 transition-all cursor-pointer" onClick={handleLike}>
              {liked ? (
                <svg
                  aria-label="Unlike"
                  fill="red"
                  height="24"
                  role="img"
                  viewBox="0 0 48 48"
                  width="24"
                >
                  <title>Unlike</title>
                  <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"></path>
                </svg>
              ) : (
                <svg
                  aria-label="Like"
                  fill="currentColor"
                  height="24"
                  role="img"
                  viewBox="0 0 24 24"
                  width="24"
                >
                  <title>Like</title>
                  <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path>
                </svg>
              )}
            </span>
            <Link className="font-semibold" to={`/post/${post._id}/likes`}>
              {likes}
            </Link>
          </div>
          <Link to={`/post/${post._id}/comments`} className="flex gap-2">
            <span className="opacity-85">
              <svg
                aria-label="Comment"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Comment</title>
                <path
                  d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"
                  fill="none"
                  stroke="white"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
              </svg>
            </span>
            <span className="font-semibold">
              {post.commentsCount}
            </span>
          </Link>
          <div>
            <span className="opacity-85">
              <svg
                aria-label="Messages"
                stroke="white"
                fill="white"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Messages</title>
                <path
                  d="M13.973 20.046 21.77 6.928C22.8 5.195 21.55 3 19.535 3H4.466C2.138 3 .984 5.825 2.646 7.456l4.842 4.752 1.723 7.121c.548 2.266 3.571 2.721 4.762.717Z"
                  fill="none"
                  stroke="white"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
                <line
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  x1="7.488"
                  x2="15.515"
                  y1="12.208"
                  y2="7.641"
                ></line>
              </svg>
            </span>
          </div>
        </div>
        <div>
          <span className="opacity-85">
            {post.isSaved ? (
              <svg
                aria-label="Remove"
                fill="white"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Remove</title>
                <path d="M20 22a.999.999 0 0 1-.687-.273L12 14.815l-7.313 6.912A1 1 0 0 1 3 21V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1Z"></path>
              </svg>
            ) : (
              <svg
                aria-label="Save"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Save</title>
                <polygon
                  fill="none"
                  points="20 21 12 13.44 4 21 4 3 20 3 20 21"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></polygon>
              </svg>
            )}
          </span>
        </div>
      </div>

      <div className="w-full px-4 pt-1">
        <p>
          <Link to={`/profile/${post.user.username}`} className="font-semibold">{post.user.username}</Link>{" "}
          <span className="opacity-95"> {post.caption}</span>
        </p>
        {post.commentsCount>0 && <Link className="opacity-65" to={`/post/${post._id}/comments`}>
          view all {post.commentsCount} comments
        </Link>}
        <p className="opacity-65 text-sm">
          {new Date(post.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  );
};

export default PostCard;
