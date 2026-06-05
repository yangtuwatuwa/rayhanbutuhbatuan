import { useState, useContext } from "react";
import { SocialContext } from "./context/SocialContext";
import Sidebar from "./components/Sidebar";
import RightPanel from "./components/RightPanel";
import PostCard from "./components/PostCard";
import CreatePost from "./components/CreatePost";
import UserProfile from "./components/UserProfile";

function App() {
  const {
    posts,
    users,
    currentUser,
    loading,
    error,
    toggleLike,
    addComment,
    toggleFollow,
    searchUsers,
    addPost,
  } = useContext(SocialContext);

  const [activeTab, setActiveTab] = useState("home");
  const [selectedUser, setSelectedUser] = useState(null);

  // Find latest user data for selected user
  const selectedUserData = selectedUser
    ? users.find(u => u.id === selectedUser.id)
    : null;

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="loading-screen">
        <p className="error-text">⚠️ Error: {error}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        currentUser={currentUser}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="main-feed">
        <div className="feed-header">
          <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
        </div>

        {activeTab === "home" && (
          <CreatePost currentUser={currentUser} onPost={addPost} />
        )}

        <div className="feed-posts">
          {posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onLike={toggleLike}
              onComment={addComment}
              currentUser={currentUser}
            />
          ))}
        </div>
      </main>

      <RightPanel
        users={users}
        currentUser={currentUser}
        onSearch={searchUsers}
        onFollow={toggleFollow}
        onSelectUser={user => setSelectedUser(user)}
      />

      {selectedUserData && (
        <UserProfile
          user={selectedUserData}
          posts={posts}
          onFollow={toggleFollow}
          onLike={toggleLike}
          onComment={addComment}
          currentUser={currentUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

export default App;