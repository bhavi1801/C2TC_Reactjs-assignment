import React, { useState, useEffect } from 'react';

function StudentForm({ addStudent, updateStudent, editingStudent }) {
  const [student, setStudent] = useState({ name: '', email: '', age: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!student.name) newErrors.name = 'Name is required';
    if (!student.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(student.email)) {
      newErrors.email = 'Email format is invalid';
    }
    if (!student.age) newErrors.age = 'Age is required';
    else if (isNaN(student.age) || student.age < 1) {
      newErrors.age = 'Age must be a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
    }

    setStudent({ name: '', email: '', age: '' });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input name="name" value={student.name} onChange={handleChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div>
        <label>Email:</label>
        <input name="email" value={student.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <label>Age:</label>
        <input name="age" value={student.age} onChange={handleChange} />
        {errors.age && <span className="error">{errors.age}</span>}
      </div>

      <button type="submit">
        {editingStudent ? 'Update Student' : 'Add Student'}
      </button>
    </form>
  );
}

export default StudentForm;