import { useState, useEffect } from 'react';

import { fetchUsers, createUser, deleteUser } from '../http.js';

export default function Users({ selectedUser, onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [newName, setNewName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadUsers() {
      try {
        const fetchedUsers = await fetchUsers();
        setUsers(fetchedUsers);
      } catch (error) {
        setMessage(error.message || 'Could not fetch users.');
      }
    }

    loadUsers();
  }, []);

  async function handleCreate(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;

    try {
      const user = await createUser(name);
      setUsers((prevUsers) => [...prevUsers, user]);
      setNewName('');
      setMessage('');
      onSelectUser(user);
    } catch (error) {
      setMessage(error.message || 'Could not create the user.');
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete ${selectedUser.name} and their places?`)) {
      return;
    }

    try {
      await deleteUser(selectedUser.id);
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user.id !== selectedUser.id)
      );
      setMessage('');
      onSelectUser(null);
    } catch (error) {
      setMessage(error.message || 'Could not delete the user.');
    }
  }

  return (
    <section className="users-section">
      <ul className="users">
        {users.map((user) => (
          <li
            key={user.id}
            className={selectedUser?.id === user.id ? 'active' : undefined}
          >
            <button onClick={() => onSelectUser(user)}>{user.name}</button>
          </li>
        ))}
      </ul>

      <form className="users-form" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="New username"
          maxLength={50}
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
        />
        <button type="submit">Create user</button>
        <button type="button" onClick={handleDelete} disabled={!selectedUser}>
          Delete selected user
        </button>
      </form>

      {message && <p className="users-message">{message}</p>}
    </section>
  );
}
