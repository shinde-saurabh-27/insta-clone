import axios from "axios";

export const follow = (userId) => axios.post(`http://localhost:3000/api/user/${userId}/follow`, null, {withCredentials: true})

export const unfollow = (userId) => axios.delete(`http://localhost:3000/api/user/${userId}/unfollow`, {withCredentials: true})

export const removeFollower = (userId) => axios.delete(`http://localhost:3000/api/user/${userId}/remove`, {withCredentials: true})

export const getFollowers = (userId) => axios.get(`http://localhost:3000/api/user/${userId}/followers`, {withCredentials: true})

export const getFollowing = (userId) => axios.get(`http://localhost:3000/api/user/${userId}/following`, {withCredentials: true})