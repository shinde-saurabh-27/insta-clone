import axios from "axios";

export const like = (postId) => axios.post(`http://localhost:3000/api/posts/${postId}/like`, null, {withCredentials: true})

export const unlike = (postId) => axios.delete(`http://localhost:3000/api/posts/${postId}/unlike`, {withCredentials: true})

export const getAllLikes = (postId, page, limit) => axios.get(`http://localhost:3000/api/posts/${postId}/likes?page=${page}&limit=${limit}`, {withCredentials: true})