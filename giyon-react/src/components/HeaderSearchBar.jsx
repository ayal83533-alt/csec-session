
function HeadersearchBar({ search, setSearch, studentCount }) {
  return (
    <>

      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 text-green-700 p-3 rounded-xl text-2xl">
              🎓
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Bootcamp Directory
              </h1>
              <p className="text-xs text-gray-500">
                Find and connect with our bootcamp students
              </p>
            </div>
          </div>

          <div className="hidden sm:block bg-green-50 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
            {studentCount} Students
          </div>
        </div>
      </header>

      <section className="bg-green-600   px-5 py-14">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Developement Bootcamp Students
          </h2>

          <p className="text-green-50 mt-3">
            Search by name or course to find a student
          </p>

          <div className="mt-8 bg-white rounded-xl p-2 flex  sm:flex-row shadow-xl">
            <input
              type="text"
              placeholder="Search students by name or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 outline-none text-gray-700 rounded-lg"
            />

            <button
              type="button"
              className="bg-green-700 hover:bg-green-800 text-white font-semibold md:px-8 px-3 py-3 rounded-lg transition"
            >
              Search
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeadersearchBar;
