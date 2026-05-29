import api from './axios';

export const login = async (data) => {
  const response = await api.post('/users/login', data);
  return response.data;
};

export const register = async (data) => {
  const response = await api.post('/users/register', data);
  return response.data;
};

export const logout = async () => {
  const response = await api.post('/users/logout');
  return response.data;
};

export const getMe = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};
