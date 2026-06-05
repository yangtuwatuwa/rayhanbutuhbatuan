import { useState } from "react";
import CommentSection from "./CommentSection";

function formatTimeAgo(timestamp) {
  const now = new Date();
  const date = new Date(timestamp);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return Math.floor(diff / 60) + "m ago";
  if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
  return Math.floor(diff / 86400) + "d ago";
}

export default function PostCard({ post, onLike, onComment, currentUser }) {
  const [showComments, setShowComments] = useState(false);

  return (
    <article className="card post-card">
      {/* Header */}
      <div className="post-header">
        <img src={post.avatar} alt={post.displayName} className="avatar avatar-sm" />
        <div>
          <span className="text-bold">{post.displayName}</span>
          <span className="text-muted"> @{post.username}</span>
          <span className="text-muted"> · {formatTimeAgo(post.timestamp)}</span>
        </div>
      </div>

      {/* Content */}
      <p className="post-content">{post.content}</p>

      {/* Image */}
      {post.image && (
        <img src={post.image} alt="Post" className="post-image" />
      )}

      {/* Actions */}
      <div className="post-actions">
        <button
          onClick={() => onLike(post.id)}
          className={`post-action-btn ${post.isLiked ? "liked" : ""}`}
        >
          {post.isLiked ? "❤️" : "🤍"} {post.likes}
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className={`post-action-btn ${showComments ? "active" : ""}`}
        >
          💬 {post.comments.length}
        </button>

        <button className="post-action-btn">
          🔄 {post.shares}
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <CommentSection
          comments={post.comments}
          onAddComment={(text) => onComment(post.id, text)}
          currentUser={currentUser}
        />
      )}
    </article>
  );
}
