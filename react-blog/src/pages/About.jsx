function About() {
  return (
    <div className="max-w-4xl mx-auto p-6 mt-20">

      <h1 className="text-3xl font-bold text-green-700 mb-6">
        About MyBlog
      </h1>

      <p className="text-gray-600 leading-7 mb-4">
        Welcome to MyBlog! This is a simple blogging application
        where users can explore blog posts and create their own posts.
      </p>

      <h2 className="text-xl font-bold mb-3">
        Our Features
      </h2>

      <ul className="list-disc pl-6 text-gray-600 space-y-2">
        <li>Browse blog posts.</li>
        <li>Read individual post details.</li>
        <li>Create new blog posts.</li>
      </ul>

    </div>
  );
}

export default About;