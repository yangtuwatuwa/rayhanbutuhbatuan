export default function Sidebar({ currentUser, activeTab, onTabChange }) {
  const navItems = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "explore", icon: "🔍", label: "Explore" },
    { id: "notifications", icon: "🔔", label: "Notifications" },
    { id: "messages", icon: "✉️", label: "Messages" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];

  return (
    <aside className="sidebar">
      <h1 className="sidebar-logo">RayMeds</h1>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`sidebar-nav-item ${activeTab === item.id ? "active" : ""}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-user">
        <img src={currentUser.avatar} alt={currentUser.username} className="avatar avatar-sm" />
        <div>
          <p className="text-bold">{currentUser.displayName}</p>
          <p className="text-muted text-sm">@{currentUser.username}</p>
        </div>
      </div>
    </aside>
  );
}
