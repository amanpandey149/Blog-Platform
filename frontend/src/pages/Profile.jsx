import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import BlogCard from '../components/BlogCard';
import { User, Mail, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const { data } = await API.get('/posts');
        const myPosts = data.filter(post => post.author._id === user._id);
        setUserPosts(myPosts);
      } catch (error) {
        console.error("Failed to fetch user posts");
      }
      setLoading(false);
    };

    if (user) {
      fetchUserPosts();
    }
  }, [user]);

  if (!user) {
    return <div className="text-center py-20">Please login to view your profile.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden mb-12"
        >
          <div className="h-32 bg-gradient-to-r from-primary-500 to-teal-400"></div>
          <div className="px-8 pb-8 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 sm:-mt-12 gap-6">
              <div className="flex items-end gap-6">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-lg overflow-hidden flex items-center justify-center text-5xl font-bold text-gray-300 bg-gray-100">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="pb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{user.username}</h1>
                  <p className="text-gray-500 flex items-center gap-2 mt-1">
                    <Mail size={16} /> {user.email}
                  </p>
                  <p className="mt-2 text-sm">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-primary-100 text-primary-800 capitalize">
                      {user.role}
                    </span>
                  </p>
                </div>
              </div>
              <button className="flex justify-center items-center gap-2 px-6 py-2 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <Settings size={18} /> Settings
              </button>
            </div>
            
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-8">
              <div className="text-center sm:text-left">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Articles</p>
                <p className="mt-1 text-3xl font-semibold text-gray-900">{userPosts.length}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* My Posts */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">My Stories</h2>
          
          {loading ? (
             <div className="flex justify-center py-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : userPosts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 border-dashed">
              <p className="text-gray-500 mb-4">You haven't written any stories yet.</p>
              <a href="/create-blog" className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700">
                Write a Story
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {userPosts.map(post => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
