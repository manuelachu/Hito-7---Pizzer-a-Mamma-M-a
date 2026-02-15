import React, { useState } from 'react';

import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = form;

    if (!email || !password) {
      return setMessage({
        type: 'danger',
        text: 'El email y la contraseña son obligatorios.',
      });
    }

    if (password.length < 6) {
      return setMessage({
        type: 'danger',
        text: 'La contraseña debe tener al menos 6 caracteres.',
      });
    }

    setMessage({
      type: 'success',
      text: 'Inicio de sesión exitoso.',
    });
    
    console.log('Datos de login:', form);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <h2 className="text-center mb-4"> Formulario de Login</h2>
          
          {message.text && (
            <div className={`alert alert-${message.type}`} role="alert">
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-white">
            <div className="mb-3">
              <label htmlFor="login-email" className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="login-email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            
            <div className="mb-3">
              <label htmlFor="login-password" className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                id="login-password"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            
            <div className="d-grid">
              <button type="submit" className="btn btn-success mt-3">
                Ingresar
              </button>
            </div>

            
            <div className="text-center mt-4">
              <p className="mb-0">¿Aún no tienes una cuenta?</p>
              <Link to="/register" className="text-success fw-bold" style={{ textDecoration: 'none' }}>
                Regístrate aquí
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;