
import { useState } from "react";
import HeadersearchBar from "./components/HeaderSearchBar";
import StudentList from "./components/StudentList";

function App() {
  const students = [
    {
      id: "id1",
      name: "Abebe Kebede",
      image: "https://i.pravatar.cc/150?img=12",
      email: "abebe@gmail.com",
      course: "JavaScript"
    },
    {
      id: "id2",
      name: "Hana Ali",
      image: "https://i.pravatar.cc/150?img=47",
      email: "hana@gmail.com",
      course: "React"
    },
    {
      id: "id3",
      name: "Dawit Bekele",
      image: "https://i.pravatar.cc/150?img=13",
      email: "dawit@gmail.com",
      course: "Node.js"
    },
    {
      id: "id4",
      name: "Sara Ahmed",
      image: "https://i.pravatar.cc/150?img=44",
      email: "sara@gmail.com",
      course: "UI/UX Design"
    }
  ];

  const [search, setSearch] = useState("");

  const filterStudent = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen mx-auto  bg-gray-50">
      <HeadersearchBar
        search={search}
        setSearch={setSearch}
        studentCount={filterStudent.length}
      />

      <main className="max-w-7xl  px-5 py-10">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-800">
            Student Directory
          </h2>
          <p className="text-gray-500 mt-1">
            Meet the talented students in our bootcamp.
          </p>
        </div>

        <StudentList students={filterStudent} />
      </main>

      <footer className="bg-white mt-10">
        <div className="max-w-7xl md:mx-auto px-5 py-7 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h2 className="font-bold text-green-700">
            🎓 ASTU Development Division Bootcamp Directory
          </h2>
          <p className="text-sm text-gray-500">
            Learn. Build. Grow.
          </p>
          <p className="text-sm text-gray-400">
            Made by <span className="text-green-600 font-bold">Ayal Dachew </span>for Bootcamp Division
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
