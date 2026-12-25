import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function PostDetails() {

  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error("Post not found");
        }

        return response.json();
      })
      .then(data => {
        setPost(data);
      })
      .catch(error => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading post...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 mt-10">{error}</p>;
  }

  if (!post || !post.id) {
    return <p className="text-center mt-10">Post not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 bg-white rounded-xl shadow">

      <p className="text-green-700 font-semibold mb-3">
        Post #{post.id}
      </p>

      <h1 className="text-3xl font-bold text-gray-800 mb-5">
        {post.title}
      </h1>

      <p className="text-gray-600 leading-8">
        {post.body}
      </p>

    </div>
  );
}

export default PostDetails;