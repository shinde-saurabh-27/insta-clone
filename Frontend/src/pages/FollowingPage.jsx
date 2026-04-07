import { useEffect, useState } from 'react'
import { getFollowing } from '../services/followServices'
import { useParams, useSearchParams } from 'react-router-dom'
import UserCard from '../components/UserCard'
import UserCardSkeleton from '../components//skeletons/UserCardSkeleton'
import Header from '../components/Header'

const FollowingPage = () => {
        const params = useParams()
        const [searchParams] = useSearchParams()

        const [following, setFollowing] = useState(null)

  return (
    <div className="text-white w-full max-w-125 mx-auto">
      <Header text={"Following"}/>
        <div className="w-full flex flex-col py-18">
          {following ? following.map((user, idx) => {
            return (
              <UserCard key={idx} user={user}/>
            );
          }): <UserCardSkeleton count={searchParams.get("count")} />}
        </div>
    </div>
  )
}

export default FollowingPage
