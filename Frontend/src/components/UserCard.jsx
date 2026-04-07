import React from "react";
import { Link } from "react-router-dom";
import FollowButton from "../components/FollowButton";

const UserCard = ({user}) => {
  return (
    // user card
    <div className="w-full px-4 py-2 flex justify-between items-center">
      {/* profile details */}
      <Link to={`/profile/${user.username}`}>
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img
              className="w-full h-full object-center object-cover"
              src={user.profileImage}
              alt="dp"
            />
          </div>
          <div>
            <h4 className="font-semibold">{user.username}</h4>
            <p className="text-sm opacity-75">{user.name}</p>
          </div>
        </div>
      </Link>

      {/* follow relation button */}
      {!user.isSelf && (
        <FollowButton
          userId={user._id}
          followingFalseStyles={"w-fit bg-[#4A5DF9] py-1.5 text-sm px-4 rounded-lg font-bold"}
          followingTrueStyles={"w-fit bg-[#25292E] py-1.5 text-sm px-4 rounded-lg font-bold"}
          styles="w-fit py-1.5 text-sm px-4 rounded-lg font-bold"
          isFollowing={user.isFollowing}
          isFollower={user.isFollower}
        />
      )}
    </div>
  );
};

export default UserCard;
