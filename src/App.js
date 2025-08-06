import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate
} from 'react-router-dom';

import LibrosView from './Components/LibrosView';
import AutorView from './Components/AutorView';
import Login from './Components/LoginView';
import Recuperar from './Components/RecuperarView';
import Registrar from './Components/RegistrarView';
import CambiarContrasena from './Components/CambiarContrasena';
import './App.css';

// FontAwesome Icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBook,
  faBookOpen,
  faUserGraduate,
  faKey,
  faRightFromBracket
} from '@fortawesome/free-solid-svg-icons';

import useInactividad from './useInactividad'; // ✅ nuevo import

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const usuario = localStorage.getItem('usuario');
    if (usuario) {
      setIsAuthenticated(true);
    }
  }, []);

  // ✅ Aplicar cierre por inactividad sólo si está autenticado
  useInactividad(() => setIsAuthenticated(false), 60000); // 1 minuto

  return (
    <Router>
      {!isAuthenticated ? (
        <Routes>
          <Route path="/recuperar" element={<Recuperar onLogin={setIsAuthenticated} />} />
          <Route path="/registrar" element={<Registrar onLogin={setIsAuthenticated} />} />
          <Route path="/login" element={<Login onLogin={setIsAuthenticated} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        <>
          <nav className="navbar">
            <div className="navbar-logo">
              <FontAwesomeIcon icon={faBookOpen} />
              <span>Biblioteca</span>
            </div>
            <div className="navbar-links">
              <NavLink to="/libros" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
                <FontAwesomeIcon icon={faBook} />
                <span>Libros</span>
              </NavLink>
              <NavLink to="/autores" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
                <FontAwesomeIcon icon={faUserGraduate} />
                <span>Autores</span>
              </NavLink>
              <NavLink to="/cambiar-contrasena" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
                <FontAwesomeIcon icon={faKey} />
                <span>Cambiar contraseña</span>
              </NavLink>
              <button
                className="logout-button"
                onClick={() => {
                  localStorage.removeItem('usuario');
                  localStorage.removeItem('token');
                  setIsAuthenticated(false);
                }}
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
                <span>Cerrar sesión</span>
              </button>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/libros" />} />
              <Route path="/libros" element={<LibrosView />} />
              <Route path="/autores" element={<AutorView />} />
              <Route path="/cambiar-contrasena" element={<CambiarContrasena />} />
              <Route path="*" element={<Navigate to="/libros" />} />
            </Routes>
          </main>
        </>
      )}
    </Router>
  );
}

export default App;
