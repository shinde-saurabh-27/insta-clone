import axios from 'axios'
import React, { useEffect, useState } from 'react'

const UserPosts = () => {
    const [posts, setPosts] = useState([])

    async function fetchPosts() {
        const res = await axios.get("http://localhost:3000/api/posts",{withCredentials: true})
        console.log(res.data)
        setPosts(res.data.posts)
    }

    useEffect(()=>{
        fetchPosts()
    }, [])

  return (
    <div>
      {
        posts.map((post, idx)=>{
            return <div key={idx} className="post">
                <img style={{width: "300px", height: "300px"}} src={post.image_url} alt="" />
                <h2>{post.caption}</h2>
                <p>{post.description}</p>
            </div>
        })
      }
    </div>
  )
}

export default UserPosts
