import axios from 'axios';

const api = axios.create({
    baseURL: 'https://techeruditestaging.com/projects/plie-api/public/api',
  // baseURL: 'http://3.7.81.243/projects/plie-api/public/api',
});

export default api;
