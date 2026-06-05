import { useEffect } from "react";
import PostCard from "./PostCard";

export default function UserProfile({ user, posts, onFollow, onLike, onComment, currentUser, onClose }) {
  const userPosts = posts.filter(p => p.userId === user.id);

  // Lock scroll while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        {/* Cover */}
        <div className="profile-cover">
          <button onClick={onClose} className="profile-close-btn">✕</button>
        </div>

        {/* Avatar */}
        <div className="profile-avatar-wrapper">
          <img src={user.avatar} alt={user.displayName} className="avatar avatar-lg profile-avatar" />
        </div>

        {/* Info */}
        <div className="profile-info">
          <div className="profile-name-row">
            <div>
              <h2 className="text-bold">{user.displayName}</h2>
              <p className="text-muted">@{user.username}</p>
            </div>
            {user.id !== currentUser.id && (
              <button
                onClick={() => onFollow(user.id)}
                className={`btn ${user.isFollowing ? "btn-following" : "btn-primary"}`}
              >
                {user.isFollowing ? "Following" : "Follow"}
              </button>
            )}
          </div>

          <p className="profile-bio">{user.bio}</p>

          <div className="profile-stats">
            <span><strong>{userPosts.length}</strong> Posts</span>
            <span><strong>{user.followers.toLocaleString()}</strong> Followers</span>
            <span><strong>{user.following.toLocaleString()}</strong> Following</span>
          </div>
        </div>

        {/* User Posts */}
        <div className="profile-posts">
          <h3 className="panel-title">Posts</h3>
          {userPosts.length > 0 ? (
            userPosts.map(post => (
              <PostCard key={post.id} post={post} onLike={onLike} onComment={onComment} currentUser={currentUser} />
            ))
          ) : (
            <p className="text-muted" style={{ textAlign: "center", padding: "2rem" }}>No posts yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
