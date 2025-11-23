// All axios requests in this file use the API_URL from the .env file via Vite's import.meta.env.VITE_API_URL
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const cardStyle = {
    margin: 'auto',
    marginTop: '5vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    padding: '2.5rem 2rem 2rem 2rem',
    minWidth: '420px',
    minHeight: '420px',
    position: 'relative',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '2rem',
    fontFamily: 'inherit',
    background: '#fafbfc',
    borderRadius: '6px',
    overflow: 'hidden',
    boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
  };

  const thtdStyle = {
    border: '1px solid #e3e6ea',
    padding: '0.75rem 1rem',
    textAlign: 'left',
    fontSize: '1rem',
  };

  const thStyle = {
    ...thtdStyle,
    background: '#f5f7fa',
    fontWeight: 'bold',
  };

  const actionBtnStyle = {
    marginRight: '0.5rem',
    padding: '0.3rem 0.8rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    background: '#f8f9fa',
    color: '#333',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'background 0.2s',
  };

  const logoutLinkStyle = {
    display: 'block',
    margin: '2rem auto 0 auto',
    color: '#007bff',
    background: 'none',
    border: 'none',
    textDecoration: 'underline',
    cursor: 'pointer',
    fontSize: '1rem',
    textAlign: 'center',
    fontWeight: 500,
  };

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);
  const [editComment, setEditComment] = useState('');

  // Get admin from localStorage
  const admin = JSON.parse(localStorage.getItem('admin'));

  // Fetch all feedbacks on mount
  useEffect(() => {
    if (!admin) {
      navigate('/admin/login');
    }
  }, [admin, navigate]);

  useEffect(() => {
    setLoading(true);
    setError('');
    axios.get(`${import.meta.env.VITE_API_URL}/api/feedback/admin`)
      .then(res => setFeedbacks(res.data))
      .catch(() => setError('Failed to fetch feedbacks.'))
      .finally(() => setLoading(false));
  }, []);

  // Edit feedback
  const handleEdit = (id, comment) => {
    setEditId(id);
    setEditComment(comment);
  };
  const handleEditSave = async (id) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/feedback/admin/${id}`, { comment: editComment });
      setFeedbacks(feedbacks.map(f => f.id === id ? res.data : f));
      setEditId(null);
      setEditComment('');
    } catch {
      setError('Failed to update feedback.');
    } finally {
      setLoading(false);
    }
  };
  // Delete feedback
  const handleDelete = async (id) => {
    setLoading(true);
    setError('');
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/feedback/admin/${id}`);
      setFeedbacks(feedbacks.filter(f => f.id !== id));
    } catch {
      setError('Failed to delete feedback.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={cardStyle}>
        <h2 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Admin Feedback Dashboard</h2>
        {loading && <div>Loading...</div>}
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Feedback</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.length === 0 && !loading ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', color: '#888' }}>No feedbacks found.</td>
              </tr>
            ) : (
              feedbacks.map(f => (
                <tr key={f.id}>
                  <td style={thtdStyle}>{f.id}</td>
                  <td style={thtdStyle}>
                    {editId === f.id ? (
                      <input value={editComment} onChange={e => setEditComment(e.target.value)} />
                    ) : (
                      f.comment
                    )}
                  </td>
                  <td style={thtdStyle}>{f.date}</td>
                  <td style={thtdStyle}>
                    {editId === f.id ? (
                      <>
                        <button style={actionBtnStyle} onClick={() => handleEditSave(f.id)}>Save</button>
                        <button style={actionBtnStyle} onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button style={actionBtnStyle} onClick={() => handleEdit(f.id, f.comment)}>Edit</button>
                        <button style={actionBtnStyle} onClick={() => handleDelete(f.id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <button style={logoutLinkStyle} onClick={handleLogout}>Log Out</button>
      </div>
    </div>
  );
}

export default AdminDashboard; 