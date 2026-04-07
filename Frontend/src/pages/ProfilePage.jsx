import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { getUserProfile } from "../services/userServices";
import FollowButton from "../components/FollowButton";
import Header from "../components/Header";

const ProfilePage = () => {
  const params = useParams();

  const [profileData, setProfileData] = useState(null);
  const [currentTab, setCurrentTab] = useState("posts");

  useEffect(() => {
    async function getUserData() {
      const res = await getUserProfile(params.username);
      setProfileData(res.data);
    }
    getUserData();
  }, []);

  return (
    profileData && (
      <div className="text-white md:w-[80%] xl:w-[70%] mx-auto w-full relative bg-[#0C1014]">
        {profileData.relationship.isSelf ? (
          <header className="w-full flex md:hidden justify-between px-4 py-2 fixed top-0 left-0 bg-[#0C1014] z-50">
            <div>
              {
                <lord-icon
                  src="https://cdn.lordicon.com/umuwriak.json"
                  trigger="hover"
                  colors="primary:#ffffff"
                  style={{ width: "24px", height: "24px" }}
                ></lord-icon>
              }
            </div>
            <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {profileData.user.username}
            </p>
            <div>
              {profileData.relationship.isSelf && (
                <lord-icon
                  src="https://cdn.lordicon.com/jfhecnmz.json"
                  trigger="hover"
                  colors="primary:#ffffff"
                  style={{ width: "24px", height: "24px" }}
                ></lord-icon>
              )}
            </div>
          </header>
        ) : (
          <div className="w-fit block md:hidden"><Header text={profileData.user.username} /></div>
        )}

        {/* profile */}
        <div className="w-full xl:w-[60%] flex gap-8 box-border px-4 mt-16 pl-6 relative">
          <div className="w-20 h-20 aspect-square box-border rounded-full overflow-hidden shrink-0">
            <img
              className="w-full h-full aspect-square object-cover object-center"
              src={profileData.user.profileImage}
              alt="dp"
            />
          </div>

          <div className="flex flex-col box-border gap-2">
            <h4 className="font-semibold">{profileData.user.username}</h4>
            <div className="flex gap-6 shrink">
              <span className="shrink">
                <span className="font-semibold">
                  {profileData.counts.posts}
                </span>
                <br />
                posts
              </span>
              <Link className="shrink"
                to={`/profile/${profileData.user.id}/followers?count=${profileData.counts.followers}`}
              >
                <span>
                  <span className="font-semibold">
                    {profileData.counts.followers}
                  </span>
                  <br />
                  followers
                </span>
              </Link>
              <Link className="shrink"
                to={`/profile/${profileData.user.id}/following?count=${profileData.counts.following}`}
              >
                <span>
                  <span className="font-semibold">
                    {profileData.counts.following}
                  </span>
                  <br />
                  following
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* name and bio */}
        <div className="w-full px-4 py-2">
          <h3 className="font-semibold text-lg">{profileData.user.name}</h3>
          <p>
            {profileData.user.bio ? profileData.user.bio : "user bio goes here"}
          </p>
        </div>

        {/* follow button or edit button */}
        <div className="w-full px-4 py-2 flex gap-2">
          {profileData.relationship.isSelf ? (
            <button
              className="w-full bg-[#25292E] py-1.5 rounded-lg"
              type="button"
            >
              Edit Profile
            </button>
          ) : (
            <>
              <FollowButton
                userId={profileData.user.id}
                followingFalseStyles={"w-full bg-[#4A5DF9] py-1.5 rounded-lg"}
                followingTrueStyles={"w-full bg-[#25292E] py-1.5 rounded-lg"}
                isFollowing={profileData.relationship.isFollowing}
                isFollower={profileData.relationship.isFollower}
                onFollowChange={(increased) => {
                  let updatedProfile = { ...profileData };
                  updatedProfile.relationship.isFollowing = increased;
                  updatedProfile.counts.followers += increased ? 1 : -1;
                  setProfileData(updatedProfile);
                }}
              />
              {profileData.relationship.isFollowing && (
                <button className="w-full bg-[#25292E] py-1.5 rounded-lg">
                  Message
                </button>
              )}
            </>
          )}
        </div>

        {/* user posts/reels/tags/saved toggle buttons */}
        <div className="w-full pt-4 flex px-8 justify-between border-b border-b-gray-700">
          <Link
            onClick={() => {
              setCurrentTab("posts");
            }}
            className={`py-2 px-5 ${currentTab === "posts" && "border-b-2"}`}
            to={`/profile/${profileData.user.username}`}
          >
            {currentTab === "posts" ? (
              <svg
                aria-label="Posts"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Posts</title>
                <rect height="6" rx="1" ry="1" width="4.667" x="3" y="1"></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="16.333"
                  y="1"
                ></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="9.667"
                  y="1"
                ></rect>
                <rect height="6" rx="1" ry="1" width="4.667" x="3" y="9"></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="16.333"
                  y="9"
                ></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="9.667"
                  y="9"
                ></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="3"
                  y="17"
                ></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="16.333"
                  y="17"
                ></rect>
                <rect
                  height="6"
                  rx="1"
                  ry="1"
                  width="4.667"
                  x="9.667"
                  y="17"
                ></rect>
              </svg>
            ) : (
              <svg
                className="opacity-75"
                aria-label="Posts"
                stroke="gray"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Posts</title>
                <path d="M20 1H4a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1Zm-9.654 13.32V9.68h3.307v4.64h-3.307Zm3.307 2V21h-3.307v-4.68h3.307ZM5 9.68h3.346v4.64H5V9.68Zm5.346-2V3h3.307v4.68h-3.307Zm5.307 2H19v4.64h-3.347V9.68Zm3.347-2h-3.347V3H19v4.68ZM8.346 3v4.68H5V3h3.346ZM5 16.32h3.346V21H5v-4.68ZM15.653 21v-4.68H19V21h-3.347Z"></path>
              </svg>
            )}
          </Link>

          <Link
            onClick={() => {
              setCurrentTab("reels");
            }}
            className={`py-2 px-5 ${currentTab === "reels" && "border-b-2"}`}
          >
            {currentTab === "reels" ? (
              <svg
                aria-label="Reels"
                fill="white"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Reels</title>
                <path d="M22.942 7.464c-.062-1.36-.306-2.143-.511-2.671a5.366 5.366 0 0 0-1.272-1.952 5.364 5.364 0 0 0-1.951-1.27c-.53-.207-1.312-.45-2.673-.513-1.2-.054-1.557-.066-4.535-.066s-3.336.012-4.536.066c-1.36.062-2.143.306-2.672.511-.769.3-1.371.692-1.951 1.272s-.973 1.182-1.27 1.951c-.207.53-.45 1.312-.513 2.673C1.004 8.665.992 9.022.992 12s.012 3.336.066 4.536c.062 1.36.306 2.143.511 2.671.298.77.69 1.373 1.272 1.952.58.581 1.182.974 1.951 1.27.53.207 1.311.45 2.673.513 1.199.054 1.557.066 4.535.066s3.336-.012 4.536-.066c1.36-.062 2.143-.306 2.671-.511a5.368 5.368 0 0 0 1.953-1.273c.58-.58.972-1.181 1.27-1.95.206-.53.45-1.312.512-2.673.054-1.2.066-1.557.066-4.535s-.012-3.336-.066-4.536Zm-7.085 6.055-5.25 3c-1.167.667-2.619-.175-2.619-1.519V9c0-1.344 1.452-2.186 2.619-1.52l5.25 3c1.175.672 1.175 2.368 0 3.04Z"></path>
              </svg>
            ) : (
              <svg
                className="opacity-75"
                aria-label="Reels"
                stroke="gray"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Reels</title>
                <path d="M22.935 7.468c-.063-1.36-.307-2.142-.512-2.67a5.341 5.341 0 0 0-1.27-1.95 5.345 5.345 0 0 0-1.95-1.27c-.53-.206-1.311-.45-2.672-.513C15.333 1.012 14.976 1 12 1s-3.333.012-4.532.065c-1.36.063-2.142.307-2.67.512-.77.298-1.371.69-1.95 1.27a5.36 5.36 0 0 0-1.27 1.95c-.206.53-.45 1.311-.513 2.672C1.012 8.667 1 9.024 1 12s.012 3.333.065 4.532c.063 1.36.307 2.142.512 2.67.297.77.69 1.372 1.27 1.95.58.581 1.181.974 1.95 1.27.53.206 1.311.45 2.672.513C8.667 22.988 9.024 23 12 23s3.333-.012 4.532-.065c1.36-.063 2.142-.307 2.67-.512a5.33 5.33 0 0 0 1.95-1.27 5.356 5.356 0 0 0 1.27-1.95c.206-.53.45-1.311.513-2.672.053-1.198.065-1.555.065-4.531s-.012-3.333-.065-4.532Zm-1.998 8.972c-.05 1.07-.228 1.652-.38 2.04-.197.51-.434.874-.82 1.258a3.362 3.362 0 0 1-1.258.82c-.387.151-.97.33-2.038.379-1.162.052-1.51.063-4.441.063s-3.28-.01-4.44-.063c-1.07-.05-1.652-.228-2.04-.38a3.354 3.354 0 0 1-1.258-.82 3.362 3.362 0 0 1-.82-1.258c-.151-.387-.33-.97-.379-2.038C3.011 15.28 3 14.931 3 12s.01-3.28.063-4.44c.05-1.07.228-1.652.38-2.04.197-.51.434-.875.82-1.26a3.372 3.372 0 0 1 1.258-.819c.387-.15.97-.329 2.038-.378C8.72 3.011 9.069 3 12 3s3.28.01 4.44.063c1.07.05 1.652.228 2.04.38.51.197.874.433 1.258.82.385.382.622.747.82 1.258.151.387.33.97.379 2.038C20.989 8.72 21 9.069 21 12s-.01 3.28-.063 4.44Zm-4.584-6.828-5.25-3a2.725 2.725 0 0 0-2.745.01A2.722 2.722 0 0 0 6.988 9v6c0 .992.512 1.88 1.37 2.379.432.25.906.376 1.38.376.468 0 .937-.123 1.365-.367l5.25-3c.868-.496 1.385-1.389 1.385-2.388s-.517-1.892-1.385-2.388Zm-.993 3.04-5.25 3a.74.74 0 0 1-.748-.003.74.74 0 0 1-.374-.649V9a.74.74 0 0 1 .374-.65.737.737 0 0 1 .748-.002l5.25 3c.341.196.378.521.378.652s-.037.456-.378.651Z"></path>
              </svg>
            )}
          </Link>

          <Link
            onClick={() => {
              setCurrentTab("tags");
            }}
            className={`py-2 px-5 ${currentTab === "tags" && "border-b-2"}`}
          >
            {currentTab === "tags" ? (
              <svg
                aria-label="Tagged"
                fill="white"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Tagged</title>
                <path d="M12.003 7c-2.205 0-4.001 1.795-4.001 4s1.796 4 4 4c2.205 0 4-1.794 4-4s-1.795-4-4-4Zm2.549 9.45H9.447l-.221.005a4.95 4.95 0 0 0-4.688 4.323l-.023.224h14.97a4.95 4.95 0 0 0-4.711-4.547l-.222-.005Zm-1.94-15.242.095.083 1.8 1.799.07.06c.075.054.161.09.253.105l.093.007h5.259a2.818 2.818 0 0 1 2.813 2.647l.005.172v14.103a2.818 2.818 0 0 1-2.646 2.813l-.172.005H3.819c-1.5 0-2.725-1.17-2.814-2.646L1 20.184V6.081c0-1.5 1.17-2.725 2.647-2.814l.172-.005h5.258a.59.59 0 0 0 .346-.112l.07-.06 1.8-1.8a1 1 0 0 1 1.32-.082Z"></path>
              </svg>
            ) : (
              <svg
                className="opacity-75"
                aria-label="Tagged"
                stroke="gray"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Tagged</title>
                <path
                  d="M21 7.48a2 2 0 0 0-2-2h-3.046a2.002 2.002 0 0 1-1.506-.683l-1.695-1.939a1 1 0 0 0-1.506 0L9.552 4.797c-.38.434-.93.682-1.506.682H5a2 2 0 0 0-2 2V19l.01.206A2 2 0 0 0 5 21h14a2 2 0 0 0 2-2V7.48ZM23 19a4 4 0 0 1-4 4H5a4 4 0 0 1-3.995-3.794L1 19V7.48a4 4 0 0 1 4-4h3.046l1.696-1.94a3 3 0 0 1 4.516 0l1.696 1.94H19a4 4 0 0 1 4 4V19Z"
                  fill="currentColor"
                ></path>
                <path
                  d="M14.5 10.419a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm2 0a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM12 16.003c3.511 0 6.555 1.99 8.13 4.906a1 1 0 0 1-1.76.95c-1.248-2.31-3.64-3.857-6.37-3.857S6.878 19.55 5.63 21.86a1 1 0 0 1-1.76-.951c1.575-2.915 4.618-4.906 8.13-4.906Z"
                  fill="currentColor"
                ></path>
              </svg>
            )}
          </Link>
        </div>

        {/* user posts */}
        {profileData.counts.posts === 0 ? (
          <div className="w-full px-8 py-12 flex gap-4 flex-col justify-center items-center">
            <svg
              aria-label="Camera"
              fill="currentColor"
              height="62"
              role="img"
              viewBox="0 0 96 96"
              width="62"
            >
              <title>Camera</title>
              <circle
                cx="48"
                cy="48"
                fill="none"
                r="47"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="2"
              ></circle>
              <ellipse
                cx="48.002"
                cy="49.524"
                fill="none"
                rx="10.444"
                ry="10.476"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2.095"
              ></ellipse>
              <path
                d="M63.994 69A8.02 8.02 0 0 0 72 60.968V39.456a8.023 8.023 0 0 0-8.01-8.035h-1.749a4.953 4.953 0 0 1-4.591-3.242C56.61 25.696 54.859 25 52.469 25h-8.983c-2.39 0-4.141.695-5.181 3.178a4.954 4.954 0 0 1-4.592 3.242H32.01a8.024 8.024 0 0 0-8.012 8.035v21.512A8.02 8.02 0 0 0 32.007 69Z"
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
            <div className="flex flex-col gap-4">
              <h1 className="text-center text-3xl font-extrabold">
                {profileData.relationship.isSelf
                  ? "Share Photos"
                  : "No Posts Yet"}
              </h1>
              <p className="text-center opacity-75">
                {profileData.relationship.isSelf
                  ? "When you share photos, they will appear on your profile."
                  : `When ${profileData.user.username} posts, you'll see their photos and videos here`}
              </p>
            </div>

            {profileData.relationship.isSelf && (
              <Link className="text-[#729bde] text-sm font-semibold cursor-pointer">
                Share your first photo
              </Link>
            )}
          </div>
        ) : (
          <div className="w-full min-h-60 flex">
            {profileData.previewPosts.posts.map((post, idx) => {
              return (
                <Link
                  className="w-1/3 h-48"
                  key={idx}
                  to={`/profile/${profileData.user.username}/p/${post._id}`}
                >
                  <div className="relative border border-black w-full h-full">
                    <img className="w-full h-full object-cover " src={post.media_url} alt="" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    )
  );
};

export default ProfilePage;
