import { createContext, useState, useEffect } from "react";
import { posts as initialPosts } from "../data/mockData";

export const SocialContext = createContext();

export function SocialProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from JSONPlaceholder API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then(data => {
        // Map API data ke format yang kita butuhkan
        const mappedUsers = data.map(user => ({
          id: user.id,
          username: user.username.toLowerCase(),
          displayName: user.name,
          avatar: `https://i.pravatar.cc/150?img=${user.id}`,
          bio: user.company.catchPhrase,
          email: user.email,
          city: user.address.city,
          followers: Math.floor(Math.random() * 5000) + 100,
          following: Math.floor(Math.random() * 500) + 50,
          isFollowing: false,
        }));

        setUsers(mappedUsers);
        setCurrentUser(mappedUsers[0]); // User pertama = current user

        // Generate posts yang pake data user dari API
        const mappedPosts = initialPosts.map(post => {
          const user = mappedUsers.find(u => u.id === post.userId);
          if (!user) return post;
          return {
            ...post,
            username: user.username,
            displayName: user.displayName,
            avatar: user.avatar,
            // Update juga avatar & username di comments
            comments: post.comments.map(c => {
              const commentUser = mappedUsers.find(u => u.id === c.userId);
              if (!commentUser) return c;
              return { ...c, username: commentUser.username, avatar: commentUser.avatar };
            }),
          };
        });

        setPosts(
          [...mappedPosts].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        );
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Toggle like
  function toggleLike(postId) {
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        };
      })
    );
  }

  // Add comment
  function addComment(postId, text) {
    if (!text.trim() || !currentUser) return;
    const newComment = {
      id: Date.now(),
      userId: currentUser.id,
      username: currentUser.username,
      avatar: currentUser.avatar,
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        return { ...post, comments: [...post.comments, newComment] };
      })
    );
  }

  // Toggle follow
  function toggleFollow(userId) {
    setUsers(prev =>
      prev.map(user => {
        if (user.id !== userId) return user;
        return {
          ...user,
          isFollowing: !user.isFollowing,
          followers: user.isFollowing ? user.followers - 1 : user.followers + 1,
        };
      })
    );
  }

  // Search users
  function searchUsers(query) {
    if (!query.trim() || !currentUser) return [];
    const q = query.toLowerCase();
    return users.filter(
      user =>
        user.id !== currentUser.id &&
        (user.username.toLowerCase().includes(q) ||
          user.displayName.toLowerCase().includes(q))
    );
  }

  // Add new post
  function addPost(content) {
    if (!content.trim() || !currentUser) return;
    const newPost = {
      id: Date.now(),
      userId: currentUser.id,
      username: currentUser.username,
      displayName: currentUser.displayName,
      avatar: currentUser.avatar,
      content: content.trim(),
      image: null,
      likes: 0,
      isLiked: false,
      comments: [],
      timestamp: new Date().toISOString(),
      shares: 0,
    };
    setPosts(prev => [newPost, ...prev]);
  }

  const value = {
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
  };

  return (
    <SocialContext.Provider value={value}>
      {children}
    </SocialContext.Provider>
  );
}
