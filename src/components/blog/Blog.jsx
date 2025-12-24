import React from "react";
import { BsBookmarksFill } from "react-icons/bs";

const Blog = ({ blog, handleBookMarked ,handleMarkedTime}) => {
  //   console.log(blog);
  const { cover, title, author_img, author, hashtags } = blog;
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-2xl">
        <figure>
          <img src={cover} alt="Shoes" />
        </figure>
        <div className="flex justify-around items-center">
          <h3>{author}</h3>
          <img className="w-16" src={author_img} alt="" />
          <button onClick={() => handleBookMarked(blog)}>
            <BsBookmarksFill size={16} />
          </button>
        </div>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="flex my-4">
            {hashtags.map((has) => (
              <p>#{has}</p>
            ))}
          </div>
          <div className="card-actions justify-end">
            <button onClick={()=>handleMarkedTime(blog.reading_time,blog.id)} className="btn btn-primary">Mark AS Read</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
