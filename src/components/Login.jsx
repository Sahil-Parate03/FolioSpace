
import { useState } from 'react';
import './Signup.css';
import supabase from '../supabase';

function Login({ onLogin, onSwitchToSignup, onBackToHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      onLogin(data.user);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <button className="back-home" onClick={onBackToHome}>
        ← Back to Home
      </button>

      <div className="signup-card">
        <h1>Welcome back</h1>
        <p>Login to continue building your portfolio.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && <p className="signup-message">{message}</p>}

        <p className="login-text">
          Don't have an account?{' '}
          <a href="#" onClick={e => {
            e.preventDefault();
            onSwitchToSignup();
          }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
