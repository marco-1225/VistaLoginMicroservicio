// src/hooks/useInactividad.js
import { useEffect } from 'react';

const useInactividad = (onLogout, tiempo = 60000) => {
  useEffect(() => {
    let timeout;

    const cerrarSesion = () => {
      alert('Sesión cerrada por inactividad');
      localStorage.removeItem('usuario');
      localStorage.removeItem('token');
      onLogout();
    };

    const resetTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(cerrarSesion, tiempo);
    };

    const eventos = ['mousemove', 'keydown', 'mousedown', 'touchstart'];

    eventos.forEach(evento => window.addEventListener(evento, resetTimer));
    resetTimer();

    return () => {
      eventos.forEach(evento => window.removeEventListener(evento, resetTimer));
      clearTimeout(timeout);
    };
  }, [onLogout, tiempo]);
};

export default useInactividad;
