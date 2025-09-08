import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/blogs/${id}/`)
      .then(res => {
        if (!res.ok) throw new Error("Blog not found");
        return res.json();
      })
      .then(data => {
        setBlog(data);
        setLoading(false);
      })
      .catch(() => {
        setBlog(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-8 text-center">
        <p>Loading blog...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mx-auto px-6 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">No Blog Found</h2>
        <Link to="/blogs" className="text-blue-600 hover:text-blue-800">
          Return To Blog Page
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/blogs" className="mb-8 inline-block text-blue-600 hover:text-blue-800">
        ← Back To Blogs
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Blog Image */}
        {blog.image && (
          <div className="shadow-md rounded overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-80 object-cover"
            />
          </div>
        )}

        {/* Blog Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
          <p className="text-gray-500 text-sm mb-4">
            By {blog.author} • {new Date(blog.posted_at).toLocaleDateString()}
          </p>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">
            {blog.body}
          </div>

          {blog.tag && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Tag</h3>
              <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm text-blue-500">
                {blog.tag}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
