import { useEffect, useState } from "react";
import { getPost } from "../services/postServices";
import { useParams, useSearchParams } from "react-router-dom";

import Header from "../components/Header";
import PostCard from "../components/PostCard";

const PostDetails = () => {
  const params = useParams();

  const [post, setPost] = useState(null);

  useEffect(() => {
    async function getPostDetails() {
      const res = await getPost(params.postId);
      setPost(res.data.post);
    }
    getPostDetails();
  }, []);

  return (
    <div className="text-white py-12 pb-36 relative w-full max-w-125 mx-auto">
      <Header text={"Post"} />

      {/* user details  */}
      {post && <PostCard post={post} />}
    </div>
  );
};

export default PostDetails;
