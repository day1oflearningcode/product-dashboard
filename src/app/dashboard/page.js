'use client';

import { useEffect, useState } from 'react';

import { supabase } from '../../../lib/supabase/client'; 

export default function Home() {
  const [username, setUsername] = useState('');
  const [userId, setUserId] = useState(1);
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [tempUsername, setTempUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    const gotUser = window.localStorage.getItem('username');
    if (gotUser) {
      setUsername(gotUser);
    }
  }, []);

  const handleStartEditUser = () => {
    setTempUsername(username);
    setIsEditingUser(true);
  };

  const handleSaveUser = async () => {
    if (!tempUsername.trim()) return;

    setLoading(true);

    const { data, error } = await supabase
      .from('users')
      .update({ username: tempUsername.trim() }) 
      .eq('id', userId)
      .select();

    if (error) {
      alert(`Database Sync Failed: ${error.message}`);
      setLoading(false);
      return;
    }

    setUsername(tempUsername.trim());
    window.localStorage.setItem('username', tempUsername.trim());
    setIsEditingUser(false);
    setLoading(false);
  };

  const handleCancelEditUser = () => {
    setIsEditingUser(false);
  };

  const handleStartEdit = (task) => {
    setIsEditing(true);
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const handleSaveEdit = (idToSave) => {
    if (!editingText.trim()) return;
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === idToSave ? { ...task, text: editingText } : task
      )
    );
    setIsEditing(false);
    setEditingText('');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingText('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        {isEditingUser ? (
          <>
            <input
              type="text"
              value={tempUsername}
              onChange={(e) => setTempUsername(e.target.value)}
              disabled={loading}
              style={{ fontSize: '24px', fontWeight: 'bold', padding: '5px' }}
            />
            <button onClick={handleSaveUser} disabled={loading} style={{ padding: '5px 10px' }}>
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button onClick={handleCancelEditUser} disabled={loading} style={{ padding: '5px 10px' }}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <h1 style={{ margin: 0 }}>Welcome, {username || 'Guest'}!</h1>
            <button onClick={handleStartEditUser} style={{ padding: '5px 10px' }}>
              Edit Name
            </button>
          </>
        )}
      </div>
    </div>
  );
}
