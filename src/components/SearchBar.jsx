import { useState, useRef, useEffect } from "react";

export default function SearchBar({ onSearch, onSelectUser }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    if (val.trim()) {
      const found = onSearch(val);
      setResults(found);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }

  function handleSelect(user) {
    onSelectUser(user);
    setQuery("");
    setResults([]);
    setIsOpen(false);
  }

  return (
    <div className="search-bar" ref={wrapperRef}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="🔍 Search users..."
        className="search-input"
      />

      {isOpen && (
        <div className="search-dropdown">
          {results.length > 0 ? (
            results.map(user => (
              <button
                key={user.id}
                onClick={() => handleSelect(user)}
                className="search-result"
              >
                <img src={user.avatar} alt={user.username} className="avatar avatar-xs" />
                <div>
                  <p className="text-bold text-sm">{user.displayName}</p>
                  <p className="text-muted text-xs">@{user.username}</p>
                </div>
              </button>
            ))
          ) : (
            <p className="search-empty">No users found</p>
          )}
        </div>
      )}
    </div>
  );
}
