import axios from "axios";

export const getUserProfile = (username) => axios.get(`http://localhost:3000/api/user/${username}`, {withCredentials: true})