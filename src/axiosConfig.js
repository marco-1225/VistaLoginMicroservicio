// src/utils/axiosConfig.js
import axios from 'axios';

const api = axios.create();

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = JSON.parse(localStorage.getItem('usuario'))?.refreshToken;

      if (!refreshToken) {
        window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        const res = await axios.post('https://microserviciologinmongoatlas.onrender.com/api/refresh-token', {
          refreshToken
        });

        // Actualizar tokens en localStorage
        const usuario = JSON.parse(localStorage.getItem('usuario'));
        localStorage.setItem('usuario', JSON.stringify({ ...usuario, refreshToken: res.data.refreshToken }));
        localStorage.setItem('token', res.data.token);

        // Reintentar solicitud original con nuevo token
        originalRequest.headers['Authorization'] = `Bearer ${res.data.token}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('usuario');
        localStorage.removeItem('token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
