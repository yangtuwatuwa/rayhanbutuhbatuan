import SearchBar from "./SearchBar";
import UserCard from "./UserCard";

export default function RightPanel({ users, currentUser, onSearch, onFollow, onSelectUser }) {
  const suggestions = users.filter(u => u.id !== currentUser.id && !u.isFollowing).slice(0, 5);

  return (
    <aside className="right-panel">
      <SearchBar onSearch={onSearch} onSelectUser={onSelectUser} />

      <div className="card">
        <h3 className="panel-title">Who to Follow</h3>
        {suggestions.map(user => (
          <UserCard key={user.id} user={user} onFollow={onFollow} />
        ))}
      </div>

      <div className="card">
        <h3 className="panel-title">Trending</h3>
        <div className="trending-item">
          <p className="text-muted text-xs">Technology</p>
          <p className="text-bold text-sm">#ReactJS</p>
          <p className="text-muted text-xs">12.4K posts</p>
        </div>
        <div className="trending-item">
          <p className="text-muted text-xs">Design</p>
          <p className="text-bold text-sm">#UIDesign</p>
          <p className="text-muted text-xs">8.9K posts</p>
        </div>
        <div className="trending-item">
          <p className="text-muted text-xs">Fitness</p>
          <p className="text-bold text-sm">#WorkoutMotivation</p>
          <p className="text-muted text-xs">15.1K posts</p>
        </div>
        <div className="trending-item">
          <p className="text-muted text-xs">Photography</p>
          <p className="text-bold text-sm">#GoldenHour</p>
          <p className="text-muted text-xs">3.7K posts</p>
        </div>
      </div>
    </aside>
  );
}
