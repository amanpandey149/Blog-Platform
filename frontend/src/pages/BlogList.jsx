import React, { useEffect, useState } from 'react';
import API from '../services/api';
import BlogCard from '../components/BlogCard';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');

  const categories = ['Technology', 'Lifestyle', 'Travel', 'Food', 'Business', 'Other'];

  useEffect(() => {
    fetchPosts();
  }, [keyword, category]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      let url = `/posts?keyword=${keyword}`;
      const { data } = await API.get(url);
      
      let filteredData = data;
      if (category) {
        filteredData = data.filter(post => post.category === category);
      }
      
      setPosts(filteredData);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Search */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Explore Blogs</h1>
            <p className="mt-2 text-lg text-gray-600">Discover articles, tutorials, and stories.</p>
          </div>
          
          <div className="w-full md:w-96">
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 bg-white"
                placeholder="Search articles..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button 
            onClick={() => setCategory('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === '' ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
          >
            All
          </button>
          {categories.map(c => (
            <button 
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === c ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-gray-900">No posts found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {posts.map(post => (
              <BlogCard key={post._id} post={post} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BlogList;
