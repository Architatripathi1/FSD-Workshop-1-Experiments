import { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent } from './studentService';

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: '', name: '', age: '', branch: '' });
  const [message, setMessage] = useState('');

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent({ ...form, age: Number(form.age) });
    setForm({ rollNo: '', name: '', age: '', branch: '' });
    setMessage('Student added');
    loadStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Student Management System</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Roll No" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} required />
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
        <input placeholder="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} required />
        <button type="submit">Add Student</button>
      </form>
      {message && <p>{message}</p>}

      <h2>Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.rollNo} - {s.name} ({s.age}) - {s.branch}{' '}
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
