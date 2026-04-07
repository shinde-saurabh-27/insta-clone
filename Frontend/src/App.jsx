import { Route, Routes } from "react-router-dom";
import { useContext, useEffect } from "react";

//pages
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import FollowersPage from "./pages/FollowersPage";
import FollowingPage from "./pages/FollowingPage";

//contexts
import { AuthContext } from "./context/authContext";

//components
import Navbar from "./components/Navbar";
import PostDetails from "./pages/PostDetails";
import LikesPage from "./pages/LikesPage";
import CommentsPage from "./pages/CommentsPage";
import CreatePost from "./pages/createPost";

const App = () => {
  const { checkAuth, user } = useContext(AuthContext);

  useEffect(() => {
    async function checkUser() {
      await checkAuth();
    }
    checkUser()
  }, []);

  return (
    <div className="bg-[#0C1014] w-full h-full">
      {user && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
        <Route path="/create" element={<CreatePost/>}/>
        <Route path="/profile/:username" element={<ProfilePage />} />
        <Route path="/profile/:id/followers" element={<FollowersPage/>}/>
        <Route path="/profile/:id/following" element={<FollowingPage/>}/>
        <Route path="/profile/:username/p/:postId" element={<PostDetails/>}/>
        <Route path="/post/:postId/likes" element={<LikesPage/>}/>
        <Route path="/post/:postId/comments" element={<CommentsPage/>}/>
      </Routes>
    </div>
  );
};

export default App;
