import { Link } from "react-router-dom";

function Home({ posts, loading, error }) {

  if (loading) {
    return <p className="text-center mt-10">Loading posts...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-600">{error}</p>;
  }

  if (posts.length === 0) {
    return <p className="text-center mt-10">No posts available.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-5 mt-20">

      <h1 className="text-3xl font-bold mb-6">
        Latest Blog Posts
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {posts.map(post => (
          <div
            key={post.id}
            className="border rounded-xl p-5 shadow-sm"
          >
            <h2 className="text-xl font-bold mb-3">
              {post.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {post.body}
            </p>

            <Link
              to={`/posts/${post.id}`}
              className="text-green-700 font-semibold"
            >
              Read More →
            </Link>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Home;