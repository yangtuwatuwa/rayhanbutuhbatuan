import { useState } from "react";

export default function CreatePost({ currentUser, onPost }) {
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) return;
    onPost(content);
    setContent("");
  }

  return (
    <div className="card create-post">
      <form onSubmit={handleSubmit} className="create-post-form">
        <img src={currentUser.avatar} alt={currentUser.username} className="avatar avatar-sm" />
        <div className="create-post-input-area">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={2}
            className="create-post-textarea"
          />
          <div className="create-post-footer">
            <span className="text-muted text-sm">{content.length}/280</span>
            <button
              type="submit"
              disabled={!content.trim() || content.length > 280}
              className="btn btn-primary"
            >
              Post
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
