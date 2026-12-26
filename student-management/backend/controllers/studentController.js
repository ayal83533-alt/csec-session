const students = require("../data/students");

// 1. GET ALL STUDENTS
const getAllStudents = (req, res) => {

    res.status(200).json({
        success: true,
        message: "Students retrieved successfully",
        data: students
    });

};

const getStudentById = (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });

};

const createStudent = (req, res) => {

    const {
        name,
        email,
        course,
        studentId
    } = req.body;

    if (!name || !email || !course || !studentId) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const emailExists = students.find(
        student => student.email === email
    );

    if (emailExists) {
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Check duplicate student ID
    const idExists = students.find(
        student => student.studentId === studentId
    );

    if (idExists) {
        return res.status(400).json({
            success: false,
            message: "Student ID already exists"
        });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,

        name,
        email,
        course,
        studentId
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });

};


const updateStudent = (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const {
        name,
        email,
        course,
        studentId
    } = req.body;

    if (!name || !email || !course || !studentId) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Check duplicate email
    const emailExists = students.find(
        s => s.email === email && s.id !== id
    );

    if (emailExists) {
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        });
    }

    const studentIdExists = students.find(
        s => s.studentId === studentId && s.id !== id
    );

    if (studentIdExists) {
        return res.status(400).json({
            success: false,
            message: "Student ID already exists"
        });
    }

    student.name = name;
    student.email = email;
    student.course = course;
    student.studentId = studentId;

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });

};


const deleteStudent = (req, res) => {

    const id = Number(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent[0]
    });

};


// EXPORT CONTROLLERS
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};