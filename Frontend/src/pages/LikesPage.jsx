import React, { useEffect, useState } from 'react'
import { getAllLikes, like } from '../services/likeServices'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import UserCard from '../components/UserCard'
import UserCardSkeleton from '../components/skeletons/UserCardSkeleton'

const LikesPage = () => {
        const params = useParams()

        const [likes, setLikes] = useState(null)

        useEffect(()=>{
                async function getLikes() {
                        const res = await getAllLikes(params.postId, 1, 10)
                        setLikes(res.data.likes)
                }
                getLikes()
        },[])

  return (
    <div className='w-full max-w-125 mx-auto relative text-white'>
      <Header text={"Likes"}/>

      <div className='w-full flex flex-col py-14'>
        {
                likes ? likes.map((like, idx)=>{
                        return <UserCard key={idx} user={like} />
                }) : <UserCardSkeleton count={10}/>
        }
      </div>
    </div>
  )
}

export default LikesPage
