import React, { useState } from 'react'
import { follow, unfollow } from '../services/followServices'

const FollowButton = ({userId, isFollowing, isFollower=false, onFollowChange, followingTrueStyles, followingFalseStyles}) => {

        const [loading, setLoading] = useState(false)
        const [following, setFollowing] = useState(isFollowing)

        async function handleClick() {
                if (loading) return
                setLoading(true)
                
                if (following) {
                        await unfollow(userId)
                        setFollowing(false)
                        onFollowChange?.(false)
                } else {
                        await follow(userId)
                        setFollowing(true)
                        onFollowChange?.(true)
                }
                setLoading(false)
        }

  return (
        // "w-full py-1.5 rounded-lg"bg-[#4A5DF9]":"bg-[#25292E]
    <button onClick={handleClick} type="button" className={`${following?followingTrueStyles:followingFalseStyles} cursor-pointer`}>
        {following ? "Following" : (isFollower ? "Follow Back" : "Follow")}
    </button>
  )
}

export default FollowButton
