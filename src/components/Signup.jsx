
import { useState } from 'react';
import './Signup.css';
import supabase from '../supabase';

function Signup({ onSwitchToLogin, onBackToHome }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name }
        }
      });

      if (error) throw error;

      setMessage('Account created! Please check your email for verification.');
      setName('');
      setEmail('');
      setPassword('');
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
        <h1>Create your account</h1>
        <p>Start building your portfolio with FolioSpace.</p>

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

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
            placeholder="Create a password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {message && <p className="signup-message">{message}</p>}

        <p className="login-text">
          Already have an account?{' '}
          <a href="#" onClick={e => {
            e.preventDefault();
            onSwitchToLogin();
          }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
