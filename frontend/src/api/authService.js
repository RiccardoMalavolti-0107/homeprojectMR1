import api from './api'

export async function submitAccountRegistration(name, email, password) {
  const serverResponse = await api.post('/api/auth/reg', { name, email, password })
  return serverResponse.data
}

export async function authenticateAccount(email, password) {
  const serverResponse = await api.post('/api/auth/login', { email, password })
  return serverResponse.data
}

export async function renewSession() {
  const serverResponse = await api.post('/api/auth/refresh-token')
  return serverResponse.data
}

export async function endAccountSession() {
  await api.post('/api/auth/logout')
}

export async function requestAccountProfile() {
  const serverResponse = await api.get('/api/users/profil')
  return serverResponse.data
}
