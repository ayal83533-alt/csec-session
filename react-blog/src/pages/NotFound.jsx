import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[70vh] mt-50 flex flex-col items-center justify-center text-center p-6">

      <h1 className="text-8xl font-bold text-green-700">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;