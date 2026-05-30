import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title"> Student Gradebook Portal</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>
        Manage your classroom rosters, assign alphanumeric grades, and query student transcripts cleanly.
      </p>
      <Link to="/login">
        <button className="btn-primary">Enter Portal Dashboard</button>
      </Link>
    </div>
  );
}

