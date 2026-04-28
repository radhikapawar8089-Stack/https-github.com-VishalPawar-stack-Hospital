import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/firebase';
import { Button } from './ui/button';
import { Stethoscope, User, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { user, profile, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Departments', path: '/departments' },
    { name: 'Doctors', path: '/doctors' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-emerald-100 flex items-center justify-between px-6 md:px-10 h-20 shrink-0">
      <div className="flex items-center gap-10">
        <Link id="nav-logo" to="/" className="flex items-center space-x-3 text-slate-800 font-bold text-2xl tracking-tight">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            <Stethoscope className="h-6 w-6" />
          </div>
          <span>MED<span className="text-emerald-600 font-extrabold">CORE</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="hover:text-emerald-600 transition-colors"
              id={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/dashboard" id="nav-dashboard">
              <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full hover:bg-slate-200 transition-colors">
                <div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-[10px] font-bold text-emerald-800">
                  {profile?.displayName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-xs font-semibold text-slate-700">{profile?.displayName || 'User'}</span>
              </div>
            </Link>
            {isAdmin && (
              <Link to="/admin" id="nav-admin">
                <Button className="bg-slate-900 text-white px-5 py-2 h-9 rounded-full text-xs font-medium hover:bg-slate-800 transition-colors">Admin Panel</Button>
              </Link>
            )}
            <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors p-2">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" id="nav-login">
              <span className="text-sm font-medium text-slate-600 hover:text-emerald-600 px-3 cursor-pointer transition-colors">Login</span>
            </Link>
            <Link to="/signup" id="nav-signup">
              <Button className="bg-slate-900 text-white px-6 py-2 h-10 rounded-full text-sm font-bold shadow-sm hover:bg-slate-800 transition-all">Sign Up</Button>
            </Link>
          </div>
        )}

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-800 p-2"
            id="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-emerald-50 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className="block text-lg text-gray-700 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-emerald-50 space-y-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="block text-lg text-emerald-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
                      Dashboard
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="block text-lg text-emerald-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
                        Admin Panel
                      </Link>
                    )}
                    <button onClick={handleLogout} className="block text-lg text-red-600 font-medium w-full text-left">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block text-lg text-emerald-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
                      Login
                    </Link>
                    <Link to="/signup" className="block" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full bg-emerald-600 text-white">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
