import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link, useParams } from 'react-router-dom'

import {comment, getAllComments} from "../services/commentServices"
import UserCardSkeleton from '../components/skeletons/UserCardSkeleton'
import { AuthContext } from '../context/authContext'

const CommentsPage = () => {
  const params = useParams()
  const {user} = useContext(AuthContext)

  const [comments, setComments] = useState(null)

  function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);

  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  };

  for (let key in intervals) {
    const value = Math.floor(seconds / intervals[key]);
    if (value >= 1) {
      return value + key[0]; 
      // y, m, w, d, h, m
    }
  }

  return "just now";
}

  async function submitHandler(e) {
    e.preventDefault()
    const commentText = e.target.elements.comment.value

    const postDetails = {...comments.postDetails}
    const commentsWithReplies = [{comment: commentText, user, parentComment: null, createdAt: Date.now()}, ...comments.commentsWithReplies]

    setComments({postDetails,commentsWithReplies})
    await comment(commentText, params.postId)
  }


  useEffect(()=>{
    async function getComments() {
      const res = await getAllComments(params.postId)
      setComments(res.data)
    }
    getComments()
  },[])

  return (
    <div className='w-full max-w-125 mx-auto h-screen relative text-white pt-14 md:pt-28'>
      <Header text={"Comments"} />

      <div className='relative'>

        {comments ? <div className='px-2 pb-60'>

          <div className='border-b border-b-gray-700 pb-6 flex gap-2'>
            <div className='w-9 h-9 rounded-full overflow-hidden shrink-0'><img className='w-full h-full object-cover object-center' src={comments.postDetails.user.profileImage} alt="" /></div>

            <div>
              <div><Link className='font-semibold' to={`/profile/${comments.postDetails.user.username}`}>{comments.postDetails.user.username}</Link> <span className='leading-none'>{comments.postDetails.caption}</span></div>

              <p className="opacity-65 text-sm">
                {new Date(comments.postDetails.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* actual comments */}
          <div className='py-6 flex flex-col gap-4'>
            {comments.commentsWithReplies.map((comment, idx)=>{
              return <div key={idx} className='flex justify-between items-center gap-4'>
                <div className='flex gap-2'>
                  <div className='w-9 h-9 mt-1 rounded-full overflow-hidden shrink-0'>
                  <img className='w-full h-full object-cover object-center' src={comment.user.profileImage} alt="" />
                </div>

                <div>
                  <div>
                    <Link className='font-semibold' to={`/profile/${comment.user.username}`}>{comment.user.username}</Link>
                    {" "}
                    <span className='text-sm w-16'> {comment.comment}</span>
                  </div>

                  <div className='text-sm opacity-60 flex gap-3'>
                    <span>{timeAgo(comment.createdAt)}</span>
                    <span>0 likes</span>
                    <span>Reply</span>
                  </div>
                </div>
                </div>

                <div className='mr-1'>
                  <svg className='opacity-75' aria-label="Like" fill="currentColor" height="12" role="img" viewBox="0 0 24 24" width="12"><title>Like</title><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path></svg>
                </div>
              </div>
            })}
          </div>

        </div> : <UserCardSkeleton count={7}/>}

        

      </div>
        {user && <div className='w-full md:w-125 px-2 py-4 h-42 bg-[#0C1014] border-t border-t-gray-700 fixed left-0 md:left-1/2 md:-translate-x-1/2 bottom-0'>
            <div className='w-full flex gap-2'>
              <div className='w-9 h-9 rounded-full overflow-hidden shrink-0'>
              <img className='w-full h-full object-cover object-center' src={user.profileImage} alt="dp" />
            </div>
            <form onSubmit={submitHandler} className='w-full h-fit flex justify-between items-start gap-4 pr-2 pt-2'>
              <textarea className='text-sm px-1 border-none outline-none w-full h-22 resize-none' name="comment" id="comment" placeholder='Add a comment ...'></textarea>
              <button type="submit">Post</button>
            </form>
            </div>
        </div>}
      
    </div>
  )
}

export default CommentsPage
