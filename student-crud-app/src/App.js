import React, { useState } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import './style.css';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const updateStudent = (updatedStudent) => {
    setStudents(students.map(student => (
      student.id === updatedStudent.id ? updatedStudent : student
    )));
    setEditingStudent(null);
  };

  const editStudent = (student) => {
    setEditingStudent(student);
  };

  return (
    <div className="app-container">
      <h1>Student Details Form (CRUD)</h1>
      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />
      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
    </div>
  );
}

export default App;
