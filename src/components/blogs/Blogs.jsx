import React, { use } from "react";
import Blog from "../blog/Blog";

const Blogs = ({ blogsPromised, handleBookMarked ,handleMarkedTime}) => {
  const blogs = use(blogsPromised);
  console.log(blogs);
  return (
    <div>
      <h3 className="text-2xl mb-4">Total Blogs :{blogs.length}</h3>
      <div className="grid grid-cols-2 gap-y-5">
        {blogs.map((blog) => (
          <Blog
            handleBookMarked={handleBookMarked}
            handleMarkedTime={handleMarkedTime}
            key={blog.id}
            blog={blog}
          ></Blog>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
