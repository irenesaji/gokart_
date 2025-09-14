"use client";

import { useState } from "react";
import Image from "next/image";

// Dummy data types
type User = {
  id: string;
  name: string;
  avatar: string;
  role: "Racer" | "Admin" | "Moderator" | "Member";
};

type Post = {
  id: string;
  user: User;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  category: "Race Results" | "Tips & Tricks" | "Equipment" | "General" | "Events";
  isLiked?: boolean;
};

// Dummy data
const dummyUsers: User[] = [
  { id: "1", name: "Rahul Sharma", avatar: "/racers/pfp1.png", role: "Racer" },
  { id: "2", name: "Priya Patel", avatar: "/racers/pfp2.png", role: "Admin" },
  { id: "3", name: "Arjun Kapoor", avatar: "/racers/pfp3.png", role: "Racer" },
  { id: "4", name: "Neha Gupta", avatar: "/racers/pfp4.png", role: "Moderator" },
  { id: "5", name: "Vikram Singh", avatar: "/racers/pfp5.png", role: "Member" },
];

const dummyPosts: Post[] = [
  {
    id: "1",
    user: dummyUsers[0],
    title: "Just broke my personal best at Mangaluru track! 🏁",
    content: "Finally managed to shave off 2.3 seconds from my previous best time. The new aerodynamic tweaks on my VGO kart really made a difference. The cornering feels so much smoother now!",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    category: "Race Results",
    isLiked: false
  },
  {
    id: "2",
    user: dummyUsers[1],
    title: "VGO Championship 2025 - Registration Now Open!",
    content: "Exciting news everyone! The annual VGO Championship is back. Registration opens today and will close on October 15th. This year we have some amazing prizes and new track layouts. Don't miss out!",
    timestamp: "5 hours ago",
    likes: 45,
    comments: 15,
    category: "Events",
    isLiked: true
  },
  {
    id: "3",
    user: dummyUsers[2],
    title: "Tire pressure optimization tips",
    content: "After months of testing, I've found that running 12-13 PSI front and 11-12 PSI rear gives the best grip on our VGO tracks. Weather conditions matter a lot too - reduce by 1 PSI on hot days.",
    timestamp: "1 day ago",
    likes: 18,
    comments: 12,
    category: "Tips & Tricks",
    isLiked: false
  },
  {
    id: "4",
    user: dummyUsers[3],
    title: "New VGO Kart Models - First Impressions",
    content: "Got to test drive the new VGO Pro Series today. The handling is incredible! The new chassis design really shows. Can't wait to see how these perform in competitive racing.",
    timestamp: "2 days ago",
    likes: 32,
    comments: 20,
    category: "Equipment",
    isLiked: true
  },
  {
    id: "5",
    user: dummyUsers[4],
    title: "Looking for racing partners in Bangalore",
    content: "Hey everyone! I'm relatively new to the VGO community and looking for some racing partners in the Bangalore area. Would love to learn from experienced racers and improve my skills.",
    timestamp: "3 days ago",
    likes: 12,
    comments: 6,
    category: "General",
    isLiked: false
  }
];

const categories = ["All", "Race Results", "Tips & Tricks", "Equipment", "General", "Events"];

export default function VGOSpace() {
  const [posts, setPosts] = useState<Post[]>(dummyPosts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "General" as Post["category"]
  });

  const filteredPosts = selectedCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const handleNewPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    
    const post: Post = {
      id: Date.now().toString(),
      user: dummyUsers[0], // Current user
      title: newPost.title,
      content: newPost.content,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      category: newPost.category,
      isLiked: false
    };
    
    setPosts([post, ...posts]);
    setNewPost({ title: "", content: "", category: "General" });
    setShowNewPostModal(false);
  };

  const getRoleColor = (role: User["role"]) => {
    switch (role) {
      case "Admin": return "text-red-500";
      case "Moderator": return "text-blue-400";
      case "Racer": return "text-yellow-400";
      default: return "text-gray-400";
    }
  };

  const getCategoryColor = (category: Post["category"]) => {
    switch (category) {
      case "Race Results": return "bg-green-500/20 text-green-400";
      case "Tips & Tricks": return "bg-blue-500/20 text-blue-400";
      case "Equipment": return "bg-purple-500/20 text-purple-400";
      case "Events": return "bg-red-500/20 text-red-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <section className="relative py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
              VGO Space
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connect with fellow racers, share experiences, and stay updated with the VGO racing community
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* New Post Button */}
            <button
              onClick={() => setShowNewPostModal(true)}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-6 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
            >
              Create New Post
            </button>

            {/* Categories */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "hover:bg-gray-700/50 text-gray-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold mb-4">Community Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Members</span>
                  <span className="text-white font-semibold">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Posts This Week</span>
                  <span className="text-white font-semibold">89</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Online Now</span>
                  <span className="text-green-400 font-semibold">156</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {filteredPosts.map(post => (
                <div key={post.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Image
                        src={post.user.avatar}
                        alt={post.user.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold">{post.user.name}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full bg-gray-700/50 ${getRoleColor(post.user.role)}`}>
                            {post.user.role}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400">{post.timestamp}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{post.content}</p>
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center space-x-6 pt-4 border-t border-gray-700/50">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        post.isLiked ? "text-red-500" : "text-gray-400 hover:text-red-400"
                      }`}
                    >
                      <svg className="w-5 h-5" fill={post.isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900/95 rounded-2xl p-8 w-full max-w-2xl text-white relative border border-gray-800 shadow-2xl">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              onClick={() => setShowNewPostModal(false)}
            >
              ✖
            </button>
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Create New Post
            </h2>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Post title..."
                value={newPost.title}
                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
              />
              
              <select
                value={newPost.category}
                onChange={(e) => setNewPost({...newPost, category: e.target.value as Post["category"]})}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                <option value="General">General</option>
                <option value="Race Results">Race Results</option>
                <option value="Tips & Tricks">Tips & Tricks</option>
                <option value="Equipment">Equipment</option>
                <option value="Events">Events</option>
              </select>
              
              <textarea
                placeholder="Share your thoughts with the community..."
                value={newPost.content}
                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                rows={6}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors resize-none"
              />
              
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={handleNewPost}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-lg font-semibold hover:scale-[1.02] transition-all duration-300"
                >
                  Post
                </button>
                <button
                  onClick={() => setShowNewPostModal(false)}
                  className="bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
