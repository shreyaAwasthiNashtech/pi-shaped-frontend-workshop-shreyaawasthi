import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  // Fetching all the notes from the backend
  const fetchNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API}/api/notes`);
      setNotes(res.data);
    } catch (err) {
      setError('Failed to load notes.');
    } finally {
      setLoading(false);
    }
  };

  // Loading notes on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  // Adding a new note
  const addNote = async () => {
    if (!text.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const res = await axios.post(`${API}/api/notes`, { text });
      setNotes(prev => [res.data, ...prev]);
      setText('');
    } catch (err) {
      setError('Failed to add note.');
    } finally {
      setSaving(false);
    }
  };

  // Deleting a note
  const deleteNote = async (id) => {
    setError(null);
    try {
      await axios.delete(`${API}/api/notes/${id}`);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      setError('Failed to delete note.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: 60,
        fontFamily: 'Poppins, sans-serif'
      }}
    >
      <div
        style={{
          width: '90%',
          maxWidth: 600,
          background: 'white',
          borderRadius: 20,
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          padding: 24,
          animation: 'fadeIn 0.6s ease-in'
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            marginBottom: 20,
            background: 'linear-gradient(to right, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            fontSize: 32,
            fontWeight: 'bold',
          }}
        >
          ✨ QuickNotes
        </h1>

        {/* Input Section */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <input
            type="text"
            placeholder="📝 Write something inspiring..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addNote()}
            style={{
              flex: 1,
              padding: '12px 16px',
              fontSize: 16,
              borderRadius: 10,
              border: '1px solid #ccc',
              outline: 'none',
              transition: '0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#667eea')}
            onBlur={(e) => (e.target.style.borderColor = '#ccc')}
          />
          <button
            onClick={addNote}
            disabled={!text.trim() || saving}
            style={{
              padding: '12px 20px',
              background: saving
                ? 'linear-gradient(to right, #a0aec0, #cbd5e0)'
                : 'linear-gradient(to right, #667eea, #764ba2)',
              color: 'white',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: 10,
              cursor: saving ? 'not-allowed' : 'pointer',
              transition: '0.3s ease',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}
          >
            {saving ? 'Saving…' : 'Add'}
          </button>
        </div>

        {loading && <p style={{ textAlign: 'center' }}>⏳ Loading notes...</p>}
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        {!loading && !error && notes.length === 0 && (
          <div style={{ textAlign: 'center', opacity: 0.7 }}>
            <p>No notes yet 🗒️</p>
            <p>Add your first one above!</p>
          </div>
        )}

        {/* Notes List */}
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notes.map((note) => (
            <li
              key={note.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8f8ff',
                padding: '12px 16px',
                borderRadius: 10,
                marginBottom: 10,
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                transition: '0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <span style={{ fontSize: 16, color: '#333' }}>{note.text}</span>
              <button
                onClick={() => deleteNote(note.id)}
                style={{
                  color: 'white',
                  background: 'linear-gradient(to right, #ff6b6b, #ee0979)',
                  border: 'none',
                  borderRadius: 6,
                  padding: '6px 12px',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 'bold',
                  transition: '0.2s'
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}