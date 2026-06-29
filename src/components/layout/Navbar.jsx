import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3 bg-obsidian-dark/80 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'py-5 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-obsidian-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">PersistIQ</span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">Dashboard</Link>
              <div className="flex items-center gap-3 ml-4">
                <span className="text-text-secondary text-sm hidden md:block">{user.displayName || user.email || 'Guest'}</span>
                <Button variant="outline" className="px-4 py-2 text-xs" onClick={handleLogout}>Sign Out</Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/auth">
                <Button variant="ghost" className="px-4 py-2">Sign In</Button>
              </Link>
              <Link to="/auth">
                <Button variant="primary" className="px-4 py-2">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
