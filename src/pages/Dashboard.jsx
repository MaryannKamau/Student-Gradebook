import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { token, logout } = useContext(AuthContext);
  const [students, setStudents] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [externalQuote, setExternalQuote] = useState('Loading daily educational quote from external API...');

  const [newUid, setNewUid] = useState('');
  const [newName, setNewName] = useState('');
  const [newMajor, setNewMajor] = useState('');

  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [courseTitle, setCourseTitle] = useState('');
  const [courseGrade, setCourseGrade] = useState('A');

  const fetchStudents = async () => {
    const res = await fetch('http://localhost:5000/api/students', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) {
      setStudents(data);
      if (data.length > 0 && !selectedStudentId) {
        setSelectedStudentId(data[0].id);
      }
    }
  };

  const fetchQuote = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/external-quote');
      const data = await res.json();
      if (res.ok) {
        setExternalQuote(`${data.quote} — (${data.source})`);
      }
    } catch (err) {
      setExternalQuote('Failed to poll live data from external API sources.');
    }
  };

  useEffect(() => { 
    fetchStudents(); 
    fetchQuote(); 
  }, []);

  const handleAddStudent = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ student_uid: newUid, name: newName, major: newMajor })
    });
    if (res.ok) {
      setNewUid(''); setNewName(''); setNewMajor('');
      fetchStudents();
    } else {
      const errData = await res.json();
      alert(errData.msg);
    }
  };

  const handleEnrollAndGrade = async (e) => {
    e.preventDefault();
    if (!selectedStudentId) return alert("Select a student first!");
    
    const res = await fetch('http://localhost:5000/api/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ student_id: selectedStudentId, course_code: courseCode, course_title: courseTitle, grade: courseGrade })
    });
    if (res.ok) {
      setCourseCode(''); setCourseTitle('');
      fetchStudents();
    }
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm("Remove this student record?")) {
      await fetch(`http://localhost:5000/api/students/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchStudents();
    }
  };

  const handleClearFailing = async () => {
    if (window.confirm("Drop all students with an 'F'?")) {
      await fetch('http://localhost:5000/api/students/clear-failing', {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchStudents();
    }
  };

  const filteredStudents = students.filter(s => s.student_uid.toLowerCase().includes(searchId.toLowerCase()));

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div style={{ backgroundColor: '#FFF5F7', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #D53F8C', margin: '1rem 0 2rem 0', fontStyle: 'italic', color: '#44337A', width: '100%' }}>
          <strong>Daily Instructor Advice:</strong> {externalQuote}
        </div>
        <h2>Instructor Gradebook Workspace</h2>
        <button onClick={logout} className="btn-danger">Sign Out</button>
      </div>

      <div className="grid-layouts">
        <fieldset>
          <legend>Create New Student Profile</legend>
          <form onSubmit={handleAddStudent}>
            <input type="text" placeholder="Unique Student ID" value={newUid} onChange={e => setNewUid(e.target.value)} required className="form-control" />
            <input type="text" placeholder="Student Full Name" value={newName} onChange={e => setNewName(e.target.value)} required className="form-control" />
            <input type="text" placeholder="Declared Major" value={newMajor} onChange={e => setNewMajor(e.target.value)} required className="form-control" />
            <button type="submit" className="btn-primary">Add Student</button>
          </form>
        </fieldset>

        <fieldset>
          <legend>Assign Course & Grade</legend>
          <form onSubmit={handleEnrollAndGrade}>
            <select value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)} className="form-control">
              <option value="">-- Choose Target Student --</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.student_uid})</option>)}
            </select>
            <input type="text" placeholder="Course Code (e.g. CS101)" value={courseCode} onChange={e => setCourseCode(e.target.value)} required className="form-control" />
            <input type="text" placeholder="Course Descriptive Title" value={courseTitle} onChange={e => setCourseTitle(e.target.value)} className="form-control" />
            <select value={courseGrade} onChange={e => setCourseGrade(e.target.value)} className="form-control">
              {['A', 'B', 'C', 'D', 'F'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <button type="submit" className="btn-primary">Submit Grade</button>
          </form>
        </fieldset>
      </div>

      <div className="search-wrapper">
        <input type="text" placeholder="Search transcripts by typing exact Student ID..." value={searchId} onChange={e => setSearchId(e.target.value)} className="form-control" style={{ margin: 0 }} />
        <button onClick={handleClearFailing} className="btn-danger" style={{ whiteSpace: 'nowrap' }}>Drop Failing Students</button>
      </div>

      <table className="ledger-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Full Name</th>
            <th>Academic Major</th>
            <th>Enrolled Courses & Grades</th>
            <th>Roster Controls</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: 'center', color: '#888' }}>No records discovered.</td></tr>
          ) : (
            filteredStudents.map(student => (
              <tr key={student.id}>
                <td><strong>{student.student_uid}</strong></td>
                <td>{student.name}</td>
                <td>{student.major}</td>
                <td>
                  {student.courses.length === 0 ? <em>No courses</em> : student.courses.map(c => (
                    <span key={c.enrollment_id} className={c.grade === 'F' ? "badge-fail" : "badge-pass"}>
                      {c.course_code}: {c.grade}
                    </span>
                  ))}
                </td>
                <td>
                  <button onClick={() => handleDeleteStudent(student.id)} style={{ color: '#E53E3E', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Drop</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}


