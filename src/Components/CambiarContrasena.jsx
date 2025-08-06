import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../CambiarContrasena.css';

function CambiarContrasena({ onExito }) {
  const [nombre, setNombre] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');
  const [cargando, setCargando] = useState(false);

  // Obtener "nombre" del localStorage al montar
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      setNombre(usuario.nombre); // <<--- aquí en minúscula
    } else {
      alert('No se encontró usuario. Inicia sesión nuevamente.');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nuevaContrasena) {
      alert('Por favor, escribe la nueva contraseña');
      return;
    }

    try {
      setCargando(true);
      const res = await axios.post(
        'https://microserviciologinmongoatlas.onrender.com/api/cambiar-contrasena',
        {
          nombre,
          nuevaContrasena
        }
      );

      alert(res.data.message);
      setNuevaContrasena('');
      if (onExito) onExito();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error al cambiar contraseña');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="cambiar-container">
      <h2>Cambiar contraseña</h2>
      <form onSubmit={handleSubmit} className="cambiar-form">
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={nuevaContrasena}
          onChange={(e) => setNuevaContrasena(e.target.value)}
        />
        <button type="submit" disabled={cargando}>
          {cargando ? 'Guardando...' : 'Actualizar'}
        </button>
      </form>
    </div>
  );
}

export default CambiarContrasena;
