import api from './axios';

export const getEvents = async (token) => {
  try {
    if (!token) {
      throw new Error('Authentication token is required');
    }
    const formData = new FormData();
    formData.append('_', '');
    
    const response = await api.post(
      '/events-listing',
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response;
  } catch (error) {
    if (error.response) {
      if (error.response.status === 401) {
        throw new Error('Authentication failed: Please login again');
      }
      const errorMessage = error.response.data?.message || 
                          error.response.data?.error || 
                          'Failed to fetch events';
      throw new Error(errorMessage);
    } else if (error.request) {
      throw new Error('Network error: No response from server. Please check your connection.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
};
