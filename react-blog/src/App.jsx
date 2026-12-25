import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load posts");
        }
        return response.json();
      })
      .then(data => setPosts(data))
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  // Add a new post
  function addPost(newPost) {
    setPosts(previousPosts => [
      newPost,
      ...previousPosts
    ]);
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              posts={posts}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/posts/:id"
          element={<PostDetails />}
        />

        <Route
          path="/new"
          element={<NewPost addPost={addPost} />}
        />

        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;