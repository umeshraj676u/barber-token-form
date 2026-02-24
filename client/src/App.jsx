import { useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import AuthForm from './components/AuthForm.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useAuth } from './context/AuthContext.jsx';

function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const isRegister = mode === 'register';

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (form) => {
    setPending(true);
    setMessage('');

    try {
      if (isRegister) {
        await register(form);
        setMessage('Registration successful. Please login.');
        navigate('/login');
      } else {
        await login(form);
        navigate('/dashboard');
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="auth-layout">
      <AuthForm mode={mode} onSubmit={handleSubmit} pending={pending} />
      {message && <p className="message">{message}</p>}
      <p className="switch-link">
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Login' : 'Register'}</Link>
      </p>
    </div>
  );
}

function Dashboard() {
  const { user, logout, refreshMe } = useAuth();
  const [message, setMessage] = useState('');

  const handleRefresh = async () => {
    try {
      await refreshMe();
      setMessage('Token is valid. User data refreshed.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="card dashboard">
      <h2>Dashboard</h2>
      <p>You are logged in with JWT authentication.</p>
      <ul>
        <li><strong>Name:</strong> {user?.name}</li>
        <li><strong>Email:</strong> {user?.email}</li>
      </ul>
      <div className="actions">
        <button type="button" onClick={handleRefresh}>Validate Token</button>
        <button type="button" className="secondary" onClick={logout}>Logout</button>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
