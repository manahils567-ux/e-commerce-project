import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(form.email, form.password);
      setLoading(false);
      navigate('/');
    }, 800);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center mb-4">
          <h2>Welcome Back!</h2>
          <p className="text-muted">Login to your ShopZone account</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-envelope"></i></span>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock"></i></span>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            <div className="text-end mt-1">
              <a href="#!" className="small" style={{ color: '#f97316' }}>Forgot password?</a>
            </div>
          </div>

          <button className="btn btn-orange w-100 py-2 fw-bold" type="submit" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : (
              <i className="bi bi-box-arrow-in-right me-2"></i>
            )}
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <hr className="my-4" />

        <p className="text-center text-muted mb-0">
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#f97316', fontWeight: 600 }}>Sign up</Link>
        </p>

        <div className="text-center mt-3">
          <Link to="/" className="text-muted small">
            <i className="bi bi-arrow-left me-1"></i>Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
