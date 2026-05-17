import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Heart, MessageCircle, Share2, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await API.get(`/posts/${id}`);
        setPost(data);
        setLoading(false);
      } catch (error) {
        toast.error("Error fetching post");
        navigate('/blogs');
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleLike = async () => {
    if (!user) return toast.info("Please login to like this post");
    try {
      const { data } = await API.post(`/posts/${id}/like`);
      setPost({ ...post, likes: data });
    } catch (error) {
      toast.error("Failed to like post");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) return toast.info("Please login to comment");
    if (!comment.trim()) return;
    try {
      const { data } = await API.post(`/posts/${id}/comment`, { content: comment });
      setPost({ ...post, comments: data });
      setComment('');
      toast.success("Comment added");
    } catch (error) {
      toast.error("Failed to add comment");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await API.delete(`/posts/${id}`);
        toast.success("Post deleted");
        navigate('/blogs');
      } catch (error) {
        toast.error("Failed to delete post");
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20 min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const isAuthor = user && post && post.author._id === user._id;
  const isAdmin = user && user.role === 'admin';
  const hasLiked = user && post.likes.includes(user._id);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 text-sm font-semibold rounded-full">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">
              • {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between border-y border-gray-100 py-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-teal-500 flex items-center justify-center text-white font-bold shadow-sm">
                {post.author.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-gray-900">{post.author.username}</p>
                <p className="text-sm text-gray-500">{post.author.email}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {(isAuthor || isAdmin) && (
                <>
                  <Link to={`/edit-blog/${post._id}`} className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                    <Edit size={20} />
                  </Link>
                  <button onClick={handleDelete} className="p-2 text-gray-500 hover:text-red-600 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </>
              )}
              <button onClick={handleShare} className="p-2 text-gray-500 hover:text-gray-900 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {post.image && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            <img src={post.image} alt={post.title} className="w-full object-cover max-h-[500px]" />
          </motion.div>
        )}

        {/* Content */}
        <div 
          className="prose prose-lg prose-primary max-w-none mb-12 text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {post.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Engagement Bar */}
        <div className="flex items-center gap-6 py-4 border-y border-gray-100 mb-10">
          <button 
            onClick={handleLike} 
            className={`flex items-center gap-2 transition-colors ${hasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
          >
            <Heart size={24} className={hasLiked ? 'fill-current' : ''} />
            <span className="font-medium text-lg">{post.likes.length}</span>
          </button>
          <div className="flex items-center gap-2 text-gray-500">
            <MessageCircle size={24} />
            <span className="font-medium text-lg">{post.comments.length}</span>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Comments ({post.comments.length})</h3>
          
          {user ? (
            <form onSubmit={handleComment} className="mb-8">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-primary-500 focus:border-primary-500 resize-none shadow-sm"
                placeholder="Leave a comment..."
                required
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors shadow-sm"
                >
                  Post Comment
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-gray-50 rounded-xl p-6 text-center mb-8 border border-gray-200">
              <p className="text-gray-600 mb-3">Please sign in to leave a comment.</p>
              <Link to="/login" className="inline-block px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
                Sign In
              </Link>
            </div>
          )}

          <div className="space-y-6">
            {post.comments.slice(0).reverse().map((c) => (
              <div key={c._id} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                  {c.user?.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-grow bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{c.user?.username || 'Unknown'}</h4>
                    <span className="text-xs text-gray-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{c.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
