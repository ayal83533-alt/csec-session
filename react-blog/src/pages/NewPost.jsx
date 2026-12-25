import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost({ addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [titleError, setTitleError] = useState("");
  const [bodyError, setBodyError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    setTitleError("");
    setBodyError("");

    let isValid = true;

  
    if (title.trim() === "") {
      setTitleError("Title is required");
      isValid = false;
    }


    if (body.trim() === "") {
      setBodyError("Content is required");
      isValid = false;
    }

   
    if (!isValid) {
      return;
    }

    
    const newPost = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim()
    };

   
    addPost(newPost);


    navigate("/");
  }

  return (
    <div className="max-w-xl mx-auto p-6 mt-30">

      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Create New Post
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {}
        <div>
          <label
            htmlFor="title"
            className="block mb-2 font-medium"
          >
    
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setTitleError("");
            }}
            placeholder="Enter post title"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          {titleError && (
            <p className="text-red-500 text-sm mt-1">
              {titleError}
            </p>
          )}
        </div>

        
        <div>
          <label
            htmlFor="body"
            className="block mb-2 font-medium"
          >
            Post Content
          </label>

          <textarea
            id="body"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setBodyError("");
            }}
            placeholder="Write your post..."
            rows="6"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          {bodyError && (
            <p className="text-red-500 text-sm mt-1">
              {bodyError}
            </p>
          )}
        </div>

     
        <button
          type="submit"
          className="w-full bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800 transition"
        >
          Publish Post
        </button>

      </form>
    </div>
  );
}

export default NewPost;