'use client';

import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import CharacterCard from './charactercard';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem('savedUserIds')) || [];

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        const newUsers = data.map((user) => ({
          ...user,
          isSave: savedIds.includes(user.id),
        }));
        setUsers(newUsers);
      });
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      const savedIds = users.filter((u) => u.isSave).map((u) => u.id);
      localStorage.setItem('savedUserIds', JSON.stringify(savedIds));
    }
  }, [users]);

  function handleOpenModal() {
    setIsOpen((prev) => !prev);
  }

  const savedUsers = users.filter((u) => u.isSave);

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="relative mb-6 w-full max-w-[320px] z-10">
        <button
          onClick={handleOpenModal}
          className="w-full bg-gray-800 text-white font-medium py-2.5 px-4 text-xs rounded border border-gray-800 hover:bg-gray-700 transition-colors"
        >
          Saved Users ({savedUsers.length})
        </button>

        <div
          className={`w-full bg-white border border-gray-200 absolute top-12 left-0 p-4 shadow-lg transition-all duration-200 ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        >
          <p className="font-bold text-[10px] text-gray-500 uppercase tracking-wider mb-2">
            Saved List
          </p>
          {savedUsers.length === 0 ? (
            <p className="text-xs text-gray-400">No saved users yet.</p>
          ) : (
            <ul className="space-y-1.5 text-xs text-gray-800 max-h-48 overflow-y-auto">
              {savedUsers.map((u) => (
                <li key={u.id} className="pb-1 border-b border-gray-100 last:border-0 truncate font-medium">
                  {u.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-6">
        {users.map((user) => (
          <CharacterCard
            key={user.id}
            user={user}
            users={users}
            setUsers={setUsers}
          />
        ))}
      </div>
    </div>
  );
}