
function StudentCard({ student }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

      {/* PROFILE IMAGE */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <img
            src={student.image}
            alt={student.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-green-100"
          />

          <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
        </div>
      </div>

      {/* STUDENT INFORMATION */}
      <div className="text-center">
        <h2 className="text-lg font-bold text-gray-800">
          {student.name}
        </h2>

        <p className="text-sm text-gray-500 mt-1 break-all">
          {student.email}
        </p>
      </div>

      {/* COURSE */}
      <div className="bg-green-50 rounded-xl p-4 mt-6">
        <p className="text-xs text-gray-500 mb-2">
          SPECIALIZATION
        </p>

        <div className="flex items-center gap-2">
          <span className="text-xl">💻</span>
          <p className="font-semibold text-green-700">
            {student.course}
          </p>
        </div>
      </div>

      {/* STUDENT ID */}
      <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">
          Student ID
        </span>

        <span className="text-sm font-bold text-gray-800">
          {student.id.toUpperCase().replace("ID", "ST00")}
        </span>
      </div>
    </div>
  );
}

export default StudentCard;
