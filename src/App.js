import React, {useState} from "react";
import './App.css'
function App() {
  const[username, setUsername]=useState('');
  const[password, setPassword]=useState('');

  const[message, setMessage]=useState('');
  const[messageColor, setMessageColor]=useState('');
  
  const handleSubmit = (e) =>
  {
    e.preventDefault();

    if(!username.trim() || !password.trim()){
      setMessage('Please fill out both fields.');
      setMessageColor('text-red-600');
      return;
    }
   if (username === 'user' && password === 'password') {
      setMessage('Welcome, user!');
      setMessageColor('text-green-600');
    } else {
      setMessage('Invalid username or password');
      setMessageColor('text-red-600');
    }
  };
  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">XLogin</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
        <div id="message" className={`message ${messageColor}`}>
          {message}
        </div>
      </div>
    </div>
  );
}

export default App;
