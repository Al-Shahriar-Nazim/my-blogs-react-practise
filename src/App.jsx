import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Blogs from "./components/blogs/Blogs";

function App() {
  const [bookMarked, setBookMarked] = useState([]);
  const [markedTime,setMarkedTime] = useState(0);

  const blogsPromised = fetch("blogs.json").then((res) => res.json());

  const handleBookMarked = (blog) => {
    const newBookMarked = [...bookMarked, blog];
    setBookMarked(newBookMarked);
  };

const handleMarkedTime = (time,id) =>{
  const newTime = markedTime+time;
  setMarkedTime(newTime);
  // console.log(id)
  handleRemoveFromBookMark(id);
}

const handleRemoveFromBookMark = (id) =>{
  const remainingBookMark = bookMarked.filter(mark =>mark.id!==id);
  setBookMarked(remainingBookMark)
}

  return (
    <>
      <Navbar></Navbar>

      <div className="container mx-auto flex mt-8">
        <div className="w-[70%]">
          <Suspense fallback={<p>Loading..!!</p>}>
            <Blogs

              handleBookMarked={handleBookMarked}
              handleMarkedTime={handleMarkedTime}
              blogsPromised={blogsPromised}
            ></Blogs>
          </Suspense>
        </div>
        <div className="w-[30%] p-5 m-3 shadow-2xl">
          <h3 className="text-2xl">Reading time :{markedTime}</h3>
          <h3 className="text-2xl">Bookmark count : {bookMarked.length}</h3>
          <hr className="my-3" />
          <div>
            {
              bookMarked.map(marked=><li className="p-2">{marked.title}</li>)
            }
            
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
