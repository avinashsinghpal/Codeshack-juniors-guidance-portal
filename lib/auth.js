// Authentication utilities using localStorage

export const AUTH_TOKEN_KEY = 'codeshack_auth_token';
export const USER_DATA_KEY = 'codeshack_user_data';

export const login = (email, password) => {
  // Mock authentication - in real app, this would call an API
  const mockUsers = [
    { id: '1', name: 'John Junior', email: 'junior@example.com', password: 'password', role: 'junior' },
    { id: '2', name: 'Sarah Mentor', email: 'mentor@example.com', password: 'password', role: 'mentor' },
    { id: '3', name: 'Admin User', email: 'admin@example.com', password: 'password', role: 'admin' },
  ];

  const user = mockUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    const token = `mock_jwt_token_${user.id}_${Date.now()}`;
    const userData = { id: user.id, name: user.name, email: user.email, role: user.role };
    
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    
    return { success: true, user: userData };
  }
  
  return { success: false, error: 'Invalid credentials' };
};

export const signup = (name, email, password, role) => {
  // Mock signup - in real app, this would call an API
  const userId = `user_${Date.now()}`;
  const token = `mock_jwt_token_${userId}_${Date.now()}`;
  const userData = { id: userId, name, email, role };
  
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
  
  return { success: true, user: userData };
};

export const logout = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(USER_DATA_KEY);
};

export const getAuthToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

export const getUserData = () => {
  if (typeof window === 'undefined') return null;
  const userData = localStorage.getItem(USER_DATA_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const isJunior = () => {
  const user = getUserData();
  return user?.role === 'junior';
};

export const isMentor = () => {
  const user = getUserData();
  return user?.role === 'mentor';
};

export const isAdmin = () => {
  const user = getUserData();
  return user?.role === 'admin';
};

