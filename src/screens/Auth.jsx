import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icons';
import { USER } from '../data/mockData';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { useToast } from '../context/ToastContext';
import './Auth.css';

// SVG icons for social logins that might not be in Icons.jsx
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.699 1.026 1.591 1.026 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.9 6.2c.7-1 1.2-2.3 1-3.6-1.2.1-2.5.8-3.2 1.7-.7.9-1.2 2.2-1.1 3.6 1.3.1 2.5-.7 3.3-1.7zm6.7 13.9c-1 1.4-2 2.9-3.6 2.9s-2.1-1-3.9-1c-1.8 0-2.4 1-3.8 1-1.6 0-2.8-1.7-3.8-3.1C2.5 17.1.6 12.2 2.6 8.8c1-1.7 2.7-2.8 4.6-2.8 1.5 0 2.9 1 3.8 1 .9 0 2.5-1.2 4.3-1.2 2.3 0 4.1 1.1 5.1 2.8-4.3 2.5-3.6 8.8.7 10.7-.5 1.5-1 3.1-1.5 4.6z"/>
  </svg>
);

export default function Auth() {
  const { navigate, setUser } = useApp();
  const { addToast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [animating, setAnimating] = useState(false);
  
  // Track the last used provider, default to null if never used
  const [lastUsed, setLastUsed] = useState(() => localStorage.getItem('lastUsedAuth'));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleToggle = () => {
    if (animating) return;
    setAnimating(true);
    setIsLogin(!isLogin);
    setTimeout(() => setAnimating(false), 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(USER); 
    navigate('profile'); 
  };

  const handleSocialLogin = async (provider) => {
    if (provider === 'google') {
      try {
        if (!auth || !googleProvider) {
          console.warn("Firebase not properly configured. Falling back to mock login.");
          localStorage.setItem('lastUsedAuth', provider);
          setLastUsed(provider);
          setUser(USER);
          navigate('profile');
          return;
        }
        await signInWithPopup(auth, googleProvider);
        localStorage.setItem('lastUsedAuth', provider);
        setLastUsed(provider);
        navigate('profile');
      } catch (error) {
        console.error("Error signing in with Google:", error);
        addToast(error.message || "Failed to sign in", 'error');
      }
    } else {
      // Mock login for Github and Apple
      localStorage.setItem('lastUsedAuth', provider);
      setLastUsed(provider);
      setUser(USER); 
      navigate('profile');
    }
  };

  return (
    <div className="auth page">
      <div className="auth-left">
        <div className="auth-content">
          <div className="auth-logo">
            <Icon name="plane" size={32} color="#0071c2" />
          </div>
          
          <h1 className="auth-title">{isLogin ? 'Log in' : 'Create an account'}</h1>
          
          <div className="social-login">
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('google')}>
              <GoogleIcon />
              <span>Continue with Google</span>
              {isLogin && lastUsed === 'google' && <span className="badge">Last used</span>}
            </button>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('github')}>
              <GitHubIcon />
              <span>Continue with GitHub</span>
              {isLogin && lastUsed === 'github' && <span className="badge">Last used</span>}
            </button>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('apple')}>
              <AppleIcon />
              <span>Continue with Apple</span>
              {isLogin && lastUsed === 'apple' && <span className="badge">Last used</span>}
            </button>
          </div>

          <div className="divider">
            <span>OR</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" placeholder="Full Name" required />
              </div>
            )}
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Email" required />
            </div>
            {!isLogin && (
              <div className="input-group">
                <label>Password</label>
                <input type="password" placeholder="Password" required />
              </div>
            )}

            <button type="submit" className="auth-submit-btn">
              Continue
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button type="button" className="auth-toggle-btn" onClick={handleToggle}>
                {isLogin ? 'Create your account' : 'Log in'}
              </button>
            </p>
          </div>
        </div>
      </div>
      
      <div className="auth-right">
        <div className="decorative-pill">
          <span>Plan your next adventure with Voyage.</span>
          <button className="pill-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </button>
        </div>
        
        <button className="auth-close-btn" onClick={() => navigate('home')} aria-label="Close Auth">
          <Icon name="close" size={24} color="#333" />
        </button>
      </div>
    </div>
  );
}
