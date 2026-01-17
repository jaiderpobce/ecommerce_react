import React, { useState } from 'react';
import './LoginForm.css'; 

function LoginForm() {
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    
    console.log(loginData);
    
    if (loginData.username && loginData.password) {
      setLoginSuccess(true);
    }
  };

  
  const renderLoginSuccessMessage = () => {
    return loginSuccess ? <p className="login-success">¡Inicio de sesión exitoso!</p> : null;
  };

  return (

<div className="login-form">
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleLoginSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="username">Correo electrónicoo:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={loginData.username}
            onChange={handleLoginChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={loginData.password}
            onChange={handleLoginChange}
            required
          />
        </div>
        <button type="submit">Ingresar</button>
        {renderLoginSuccessMessage()}
      </form>
    </div>
  );
}

export default LoginForm;