import React, { useRef, useState } from 'react'
import Header from '../components/Header'
import { createPost } from '../services/postServices'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
        const navigate = useNavigate()

        const [caption, setCaption] = useState('')

        const postImageInputRef = useRef()

        async function handleSubmit(e) {
                e.preventDefault()
                const file = postImageInputRef.current.files[0]
                
                await createPost(file, caption)
                navigate("/")
        }

  return (
    <div className='w-full h-full text-white'>
      <Header text={"Create Post"} />

      <div className='w-full h-full max-w-125 mx-auto flex items-center justify-center'>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4 w-[80%]'>
                <label className='bg-blue-500 px-4 py-2 rounded-lg' htmlFor="postImage">choose image from device</label>
                <input ref={postImageInputRef} hidden type="file" name="postImage" id="postImage" />
                <input onInput={(e)=>{setCaption(e.target.value)}} className='border border-blue-500 px-4 py-2 rounded-lg outline-none' type="text" name="caption" id="caption" placeholder='Enter caption'/>
                <button className='px-4 py-2 rounded-lg bg-amber-600 w-1/3 self-center font-bold' type="submit">Post</button>
        </form>
      </div>
    </div>
  )
}

export default CreatePost
