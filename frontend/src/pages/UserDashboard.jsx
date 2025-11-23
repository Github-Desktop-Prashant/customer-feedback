// All axios requests in this file use the API_URL from the .env file via Vite's import.meta.env.VITE_API_URL
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// If using react-router-dom for navigation
// import { Link } from 'react-router-dom';

function UserDashboard() {
  // State for user authentication
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  // State for submitted feedback
  const [savedFeedback, setSavedFeedback] = useState('Hii');
  // State for textarea value
  const [draftFeedback, setDraftFeedback] = useState('');
  // Show/hide form
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const hasFeedback = savedFeedback.trim() !== '';

  const handleChange = (e) => setDraftFeedback(e.target.value);

  // Get userId from user state
  const userId = user?.id;

  // Listen for localStorage changes (e.g., logout in another tab)
  useEffect(() => {
    const handleStorage = () => {
      setUser(JSON.parse(localStorage.getItem('user')));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Fetch user's feedback on mount or when userId changes
  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    setError('');
    axios.get(`${import.meta.env.VITE_API_URL}/api/feedback/user/${userId}`)
      .then(res => {
        setSavedFeedback(res.data.comment || '');
      })
      .catch(err => {
        if (err.response?.status !== 204) {
          setError('Failed to fetch feedback.');
        }
      })
      .finally(() => setLoading(false));
  }, [userId]);

  // Redirect to login if not authenticated
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/feedback/user/${userId}`, {
        comment: draftFeedback,
      });
      setSavedFeedback(res.data.comment);
      setShowForm(false);
    } catch (err) {
      setError('Failed to submit feedback.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setDraftFeedback('');
    setShowForm(true);
  };

  const handleEdit = () => {
    setDraftFeedback(savedFeedback);
    setShowForm(true);
  };

  // Handle logout: clear user from localStorage and state, then navigate
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const pageStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f0f2f5',
  };

  const cardStyle = {
    background: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '2rem',
    width: '350px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    textAlign: 'center',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 500,
    textAlign: 'left',
  };

  const textareaStyle = {
    width: '94%',
    minHeight: '80px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '1rem',
    resize: 'vertical',
    fontSize: '1rem',
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#007bff',
    color: 'white',
    fontSize: '1rem',
    cursor: 'pointer',
  };

  const linkButtonStyle = {
    display: 'block',
    marginTop: '1.5rem',
    color: '#007bff',
    textDecoration: 'underline',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    font: 'inherit',
    marginLeft: 'auto',
    marginRight: 'auto',
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2>Feedback</h2>
        {loading && <div>Loading...</div>}
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', margin: '1rem 0' }}>
            <button
              type="button"
              style={{ ...buttonStyle, width: 'auto', backgroundColor: hasFeedback ? '#ccc' : '#007bff' }}
              onClick={handleAdd}
              disabled={hasFeedback}
            >
              Add Feedback
            </button>
            <button
              type="button"
              style={{ ...buttonStyle, width: 'auto', backgroundColor: !hasFeedback ? '#ccc' : '#28a745' }}
              onClick={handleEdit}
              disabled={!hasFeedback}
            >
              Edit Feedback
            </button>
          </div>
          {showForm && (
            <>
              <textarea
                id="feedback"
                style={textareaStyle}
                value={draftFeedback}
                onChange={handleChange}
                placeholder="Enter your feedback here..."
              />
              <button type="submit" style={buttonStyle}>
                {hasFeedback ? 'Update' : 'Submit'}
              </button>
            </>
          )}
        </form>
        {/* Show user's feedback below the form */}
        {hasFeedback && !showForm && (
          <div style={{ marginTop: '1.5rem', color: '#333', background: '#f8f9fa', padding: '1rem', borderRadius: '6px' }}>
            <strong>Your Feedback:</strong>
            <div style={{ marginTop: '0.5rem' }}>{savedFeedback}</div>
          </div>
        )}
        <button type="button" onClick={handleLogout} style={linkButtonStyle}>
          LogOut
        </button>
      </div>
    </div>
  );
}

export default UserDashboard; 