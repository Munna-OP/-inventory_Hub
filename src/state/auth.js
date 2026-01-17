// Legacy file (previously localStorage-based).
// The app now uses real MongoDB auth via AuthContext.
// Import { useAuth } from './authContext.jsx' instead.

export function getCurrentUser() {
  throw new Error('Use AuthContext: import { useAuth } from ./authContext.jsx')
}

export function login() {
  throw new Error('Use AuthContext: call login() from useAuth()')
}

export function logout() {
  throw new Error('Use AuthContext: call logout() from useAuth()')
}
