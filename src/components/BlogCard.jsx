import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blogs/${blog.id}`} key={blog.id}>
      <div className="shadow-lg rounded-md cursor-pointer p-4 hover:shadow-2xl transition">
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-48 object-cover rounded-md mb-4"
          />
        )}
        <h1 className="text-xl font-bold">{blog.title}</h1>
        <p className="text-gray-500 text-sm mt-1">By {blog.author} • {new Date(blog.posted_at).toLocaleDateString()}</p>
        <p className="text-gray-700 mt-3 line-clamp-3">{blog.body}</p>
        <span className="inline-block mt-2 text-sm text-blue-600 font-medium">Read More →</span>
      </div>
    </Link>
  );
};

export default BlogCard;
