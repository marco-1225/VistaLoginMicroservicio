import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../LoginView.css';
import logo from '../logo.svg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';


function Login({ onLogin }) {
  const [nombre, setNombre] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mostrarContraseña, setMostrarContraseña] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://microserviciologinmongoatlas.onrender.com/api/login', {
        Nombre: nombre,
        Contraseña: contraseña,
      });

      alert(res.data.message);
      localStorage.setItem('usuario', JSON.stringify(res.data.usuario));
      localStorage.setItem('token', res.data.token);
      onLogin(true);
      navigate('/');
    } catch (err) {
      alert('Credenciales incorrectas');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <img src={logo} alt="Logo" />
        <h2>Bienvenido</h2>
        <p>Accede con tu cuenta para gestionar el sistema de manera segura.</p>
      </div>

      <div className="login-right">
        <h2>Iniciar sesión</h2>
        <form onSubmit={handleLogin}>
          <label>Correo o nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label>Contraseña</label>
          <div className="password-wrapper">
            <input
              type={mostrarContraseña ? 'text' : 'password'}
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setMostrarContraseña(!mostrarContraseña)}
              title={mostrarContraseña ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            >
              <FontAwesomeIcon icon={mostrarContraseña ? faEyeSlash : faEye} />
            </span>
          </div>

          <div className="buttons">
            <button type="submit" className="btn-primary">Entrar</button>
            <div className="sub-buttons">
              <button type="button" className="btn-secondary" onClick={() => navigate('/recuperar')}>
                ¿Olvidaste tu contraseña?
              </button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/registrar')}>
                Registrar nuevo usuario
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
