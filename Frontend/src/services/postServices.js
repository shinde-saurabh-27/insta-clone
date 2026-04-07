import axios from "axios";

export const getPost = (postId) => axios.get(`http://localhost:3000/api/posts/${postId}`, {withCredentials: true})

export const createPost = (media, caption) => {
        const formData = new FormData()
        formData.append("image", media)
        formData.append("caption", caption)

        return axios.post(`http://localhost:3000/api/posts`, formData, {withCredentials: true})
}

export const getAllPosts = (userId) => axios.get(`http://localhost:3000/api/user/${userId}/posts`, {withCredentials: true})

export const getFeed = () => axios.get("http://localhost:3000/api/posts/home/feed", {withCredentials: true})