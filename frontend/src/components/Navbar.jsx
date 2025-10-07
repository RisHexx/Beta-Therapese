import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const goToDashboard = () => {
    if (!user) return;
    if (user.role === 'admin') navigate('/dashboard/admin');
    else if (user.role === 'therapist') navigate('/dashboard/therapist');
    else navigate('/dashboard/user');
  };

  // Helper function to get active class
  const getActiveClass = (path) => {
    return location.pathname === path ? 'btn btn--primary' : 'btn btn--light';
  };

  // Helper function for dashboard active state
  const getDashboardActiveClass = () => {
    const dashboardPaths = ['/dashboard/admin', '/dashboard/therapist', '/dashboard/user', '/admin'];
    return dashboardPaths.includes(location.pathname) ? 'btn btn--primary' : 'btn btn--light';
  };

  return (
    <nav className="navbar">
      <div className="navbar__brand" onClick={() => navigate('/')}>Therapease</div>
      <div className="navbar__links">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="btn btn--light">Login</Link>
            <Link to="/signup" className="btn btn--primary">Sign Up</Link>
          </>
        ) : (
          <>
            <Link to="/posts" className={getActiveClass('/posts')}>Posts</Link>
            {/* Only show Journal for regular users */}
            {user?.role === 'user' && (
              <Link to="/journals" className={getActiveClass('/journals')}>Journal</Link>
            )}
            {/* Only show Therapists page for regular users and admins */}
            {(user?.role === 'user' || user?.role === 'admin') && (
              <Link to="/therapists" className={getActiveClass('/therapists')}>Therapists</Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin" className={getActiveClass('/admin')}>Admin</Link>
            )}
            <button className={getDashboardActiveClass()} onClick={goToDashboard}>Dashboard</button>
            <span className="navbar__user">{user?.name} ({user?.role})</span>
            <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
