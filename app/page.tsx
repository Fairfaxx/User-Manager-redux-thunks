'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addUser,
  deleteUser,
  getUsers,
  editUser,
  toggleUserActive,
} from './store/usersSlice';
import { RootState } from './store/store';

export default function Home() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [error, setError] = useState('');
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingUser, setEditingUser] = useState({
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    active: true,
  });
  const [newUser, setNewUser] = useState({
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    active: true,
  });

  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function handlerUsers(debouncedQuery: string, signal: AbortSignal) {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://dummyjson.com/users/search?q=${debouncedQuery}`,
          { signal },
        );

        dispatch(getUsers(response.data.users));
      } catch (error) {
        if (!axios.Cancel) {
          setError('There was an error, try again');
        }
      } finally {
        setLoading(false);
      }
    }

    handlerUsers(debouncedQuery, signal);

    return () => controller.abort();
  }, [debouncedQuery]);

  function handleChange(e) {
    const { name, value } = e.target;

    setNewUser({
      ...newUser,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (newUser) dispatch(addUser(newUser));
  }

  function handleeditingUserChange(id: number) {
    const user = users.find((user) => user.id === id);
    if (user) {
      setEditingUserId(user.id);
      setEditingUser(user);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between py-7 px-16 mx-auto bg-white dark:bg-black sm:items-start">
        <div>
          <div>
            <form onSubmit={handleSubmit}>
              <label htmlFor="firstName">First Name: </label>
              <input
                type="text"
                name="firstName"
                value={newUser.firstName}
                onChange={handleChange}
              />
              <label htmlFor="lastName">Last Name: </label>
              <input
                type="text"
                name="lastName"
                value={newUser.lastName}
                onChange={handleChange}
              />
              <label htmlFor="email">email: </label>
              <input
                type="text"
                name="email"
                value={newUser.email}
                onChange={handleChange}
              />
              <button type="submit">Add user</button>
            </form>
          </div>
          <div>
            {error && <p>{error}</p>}
            {loading && <p>Loading...</p>}
          </div>
          <ul>
            {users.map((user) => (
              <li className="my-2" key={user.id}>
                Name: {user.firstName} - Last Name: {user.lastName} - Email:{' '}
                {user.email} - Active: {user.active ? 'Active' : 'Inactive'}
                <button
                  className="border border-red-500 rounded-2xl p-1.5 mx-1.5"
                  onClick={() => dispatch(deleteUser(user.id))}
                >
                  Delete User
                </button>
                <button
                  className="border border-blue-500 rounded-2xl p-1.5 mx-1.5"
                  onClick={() => dispatch(toggleUserActive(user.id))}
                >
                  Switch Active
                </button>
                {editingUserId === user.id ? (
                  <>
                    <input
                      name="firstName"
                      value={editingUser.firstName}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          [e.target.name]: e.target.value,
                        })
                      }
                    />
                    <input
                      name="lastName"
                      value={editingUser.lastName}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          [e.target.name]: e.target.value,
                        })
                      }
                    />
                    <input
                      name="email"
                      value={editingUser.email}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          [e.target.name]: e.target.value,
                        })
                      }
                    />
                    <button
                      className="border border-amber-500 rounded-2xl p-1.5 mx-1.5"
                      onClick={() => {
                        if (!editingUser) return;
                        dispatch(editUser(editingUser));
                        setEditingUserId(null);
                        setEditingUser({});
                      }}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <button
                    className="border border-yellow-500 rounded-2xl p-1.5 mx-1.5"
                    onClick={() => handleeditingUserChange(user.id)}
                  >
                    Edit Title
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
