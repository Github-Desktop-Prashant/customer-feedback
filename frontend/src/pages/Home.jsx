import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Welcome to the Feedback System</h1>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/login">
          <button>User Login</button>
        </Link>
        <Link to="/admin/login">
          <button>Admin Login</button>
        </Link>
      </div>
    </div>
  );
}

export default Home; 