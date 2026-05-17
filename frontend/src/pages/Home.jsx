import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import BlogCard from '../components/BlogCard';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await API.get('/posts');
        setPosts(data.slice(0, 6)); // Get latest 6 posts
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-24 pb-32">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-teal-50 opacity-90"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100/50 text-primary-700 font-medium text-sm mb-6 border border-primary-200 backdrop-blur-sm"
            >
              <Sparkles size={16} />
              <span>Discover new perspectives</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8"
            >
              Read, Write, and <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500">
                Inspire.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-xl text-gray-600 mb-10 leading-relaxed"
            >
              Join a vibrant community of thinkers and creators. Share your stories with the world on Lumina.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/blogs" className="px-8 py-4 rounded-full bg-gradient-to-r from-primary-600 to-teal-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Start Reading
              </Link>
              <Link to="/register" className="px-8 py-4 rounded-full bg-white text-gray-900 font-semibold text-lg shadow-md border border-gray-200 hover:bg-gray-50 transition-all hover:-translate-y-1">
                Create Account
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Latest Stories</h2>
              <p className="mt-2 text-gray-600">Discover what our community is talking about.</p>
            </div>
            <Link to="/blogs" className="hidden sm:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">
              View all <ArrowRight size={18} />
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map(post => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
          
          <div className="mt-10 sm:hidden flex justify-center">
             <Link to="/blogs" className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">
              View all <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
