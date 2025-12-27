import api from './axios';

export const loginUser = async (email, password) => {
  try {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    const { data } = await api.post('/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return data;
  } catch (err) {
    if (err.response) {
      throw new Error(
        err.response.data?.message ||
        err.response.data?.error ||
        'Login failed. Please check your credentials.'
      );
    }
    if (err.request) {
      throw new Error('Network error: Please check your internet connection.');
    }
    throw new Error(err.message || 'An unexpected error occurred');
  }
};
