export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  const resData = await response.json();

  if (!response.ok) {
    throw new Error(resData.message || 'Request failed.');
  }

  return resData;
}

function jsonOptions(method, body) {
  return {
    method,
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  };
}

export async function fetchAvailablePlaces() {
  const resData = await request('/places');
  return resData.places;
}

export async function fetchUsers() {
  const resData = await request('/users');
  return resData.users;
}

export async function createUser(name) {
  const resData = await request('/users', jsonOptions('POST', { name }));
  return resData.user;
}

export async function deleteUser(userId) {
  await request(`/users/${userId}`, { method: 'DELETE' });
}

export async function fetchUserPlaces(userId) {
  const resData = await request(`/users/${userId}/places`);
  return resData.places;
}

export async function addUserPlace(userId, placeId) {
  await request(`/users/${userId}/places`, jsonOptions('POST', { placeId }));
}

export async function removeUserPlace(userId, placeId) {
  await request(`/users/${userId}/places/${placeId}`, { method: 'DELETE' });
}
