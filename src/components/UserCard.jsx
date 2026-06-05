export default function UserCard({ user, onFollow, isCurrentUser = false }) {
  return (
    <div className="user-card">
      <img src={user.avatar} alt={user.username} className="avatar avatar-sm" />
      <div className="user-card-info">
        <p className="text-bold text-sm">{user.displayName}</p>
        <p className="text-muted text-xs">@{user.username}</p>
      </div>
      {!isCurrentUser && (
        <button
          onClick={() => onFollow(user.id)}
          className={`btn btn-sm ${user.isFollowing ? "btn-following" : "btn-primary"}`}
        >
          {user.isFollowing ? "Following" : "Follow"}
        </button>
      )}
    </div>
  );
}
