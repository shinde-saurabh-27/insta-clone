import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getFollowers } from "../services/followServices";
import Header from "../components/Header";
import UserCard from "../components/UserCard";
import UserCardSkeleton from "../components/skeletons/UserCardSkeleton";

const FollowersPage = () => {
  const params = useParams();
  const [searchParams] = useSearchParams()

  const [followers, setFollowers] = useState(null);

  useEffect(() => {
    async function getAllFollowers() {
      const res = await getFollowers(params.id);
      setFollowers(res.data.followers);
    }
    getAllFollowers();
  }, []);

  return (
      <div className="text-white w-full max-w-125 mx-auto">
        <Header text={"Followers"} />
        <div className="w-full flex flex-col pt-18">
          {followers ? 
          followers.map((follower, idx) => {
            return (
              <UserCard key={idx} user={follower}/>
            );
          }) : 
          <UserCardSkeleton count={searchParams.get("count")} />}
        </div>
      </div>
  );
};

export default FollowersPage;
