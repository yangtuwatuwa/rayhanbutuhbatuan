import { useState, useRef } from "react";

export default function CommentSection({ comments, onAddComment, currentUser }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text);
    setText("");
    inputRef.current?.focus();
  }

  function formatTime(timestamp) {
    const now = new Date();
    const date = new Date(timestamp);
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff / 60) + "m ago";
    if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
    return Math.floor(diff / 86400) + "d ago";
  }

  return (
    <div className="comment-section">
      {comments.map(comment => (
        <div key={comment.id} className="comment">
          <img src={comment.avatar} alt={comment.username} className="avatar avatar-xs" />
          <div className="comment-body">
            <span className="text-bold text-sm">{comment.username}</span>
            <span className="comment-text">{comment.content}</span>
            <span className="text-muted text-xs">{formatTime(comment.timestamp)}</span>
          </div>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="comment-form">
        <img src={currentUser.avatar} alt={currentUser.username} className="avatar avatar-xs" />
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a comment..."
          className="comment-input"
        />
        <button type="submit" disabled={!text.trim()} className="btn btn-sm">
          Send
        </button>
      </form>
    </div>
  );
}
