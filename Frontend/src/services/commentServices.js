import axios from "axios"

export const comment = (text, postId) => axios.post(`http://localhost:3000/api/posts/${postId}/comment`, {comment: text}, {withCredentials: true})

export const reply = (text, postId, commentId) => axios.post(`http://localhost:3000/api/posts/${postId}/reply/${commentId}`, {comment: text}, {withCredentials: true})

export const deleteComment = (postId, commentId) => axios.delete(`http://localhost:3000/api/posts/${postId}/comment/${commentId}`, {withCredentials: true})

export const getAllComments = (postId) => axios.get(`http://localhost:3000/api/posts/${postId}/comments`, {withCredentials: true})