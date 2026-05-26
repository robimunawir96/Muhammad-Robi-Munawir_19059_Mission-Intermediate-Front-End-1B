import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Search, LogOut, Settings, HelpCircle } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isLoggedIn = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      const email = localStorage.getItem('userEmail');
      if (email) setUserEmail(email);
    }
  }, [isLoggedIn]);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <Link href={isLoggedIn ? "/home" : "/"} className="navbar-logo">
            CHILL
          </Link>
          {isLoggedIn && (
            <div className="navbar-links">
              <Link href="/home" className="navbar-link active">Home</Link>
              <Link href="/home" className="navbar-link">TV Shows</Link>
              <Link href="/home" className="navbar-link">Movies</Link>
              <Link href="/home" className="navbar-link">New & Popular</Link>
              <Link href="/home" className="navbar-link">My List</Link>
            </div>
          )}
        </div>
        <div className="navbar-right">
          <button className="navbar-icon-btn">
            <Search size={20} />
          </button>
          {isLoggedIn ? (
            <div className="navbar-profile-container" onMouseEnter={() => setShowDropdown(true)} onMouseLeave={() => setShowDropdown(false)}>
              <div className="navbar-profile" onClick={() => setShowDropdown(!showDropdown)}>
                <User size={20} />
              </div>
              <div className={`navbar-dropdown-wrapper ${showDropdown ? 'show' : ''}`}>
                <div className="navbar-dropdown-caret"></div>
                <div className="navbar-dropdown">
                  <div className="navbar-dropdown-profiles">
                    <div className="navbar-dropdown-item profile-item" style={{ cursor: 'default' }}>
                      <div className="profile-avatar bg-blue"></div>
                      <span style={{ wordBreak: 'break-all' }}>{userEmail || 'My Profile'}</span>
                    </div>
                  </div>
                  
                  <div className="navbar-dropdown-links">
                    <Link href="#" className="navbar-dropdown-item">
                      <Settings size={16} />
                      <span>Account</span>
                    </Link>
                    <Link href="#" className="navbar-dropdown-item">
                      <HelpCircle size={16} />
                      <span>Help Center</span>
                    </Link>
                  </div>
                  
                  <div className="navbar-dropdown-divider"></div>
                  
                  <button 
                    className="navbar-dropdown-item signout-btn" 
                    onClick={() => {
                      localStorage.removeItem('userEmail');
                      router.push('/login');
                    }}
                  >
                    Sign out of Chill
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link href="/login" className="navbar-auth-link">Sign In</Link>
              <Link href="/register" className="navbar-btn-register">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
