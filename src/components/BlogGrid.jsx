import BlogCard from './BlogCard';
import React, { useState, useEffect } from 'react';

const BlogGrid = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/blogs/") 
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div className="flex flex-wrap mx-16 justify-center my-24 gap-12">
      {blogs.length > 0 ? (
        blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))
      ) : (
        <p className="text-gray-500">No blog posts available.</p>
      )}
    </div>
  );
};

export default BlogGrid;
