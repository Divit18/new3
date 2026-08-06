import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import { Icon } from '../components/Icons';
import { USER } from '../data/mockData';
import './Profile.css';

export default function Profile() {
  const { navigate, theme, toggleTheme, user, setUser } = useApp();

  const menuItems = [
    { icon: 'user', label: 'Personal Information' },
    { icon: 'card', label: 'Payment Methods', badge: '3' },
    { icon: 'support', label: 'Help & Support' },
  ];

  const handleLogout = () => {
    setUser(null);
    navigate('home');
  };

  return (
    <div className="profile page">
      <TopBar title="Profile" transparent rightAction={
        user ? (
          <button className="icon-btn-transparent press">
            <Icon name="settings" size={20} color="var(--text-primary)" />
          </button>
        ) : null
      } />
      
      <main className="page-content profile-content">
        {!user ? (
          <div className="guest-state stagger-1 animate-fade-in-up">
            <div className="guest-icon">
              <Icon name="user" size={48} color="var(--text-tertiary)" />
            </div>
            <h2>Unlock the World</h2>
            <p>Sign in to manage your bookings, save your favorite destinations, and earn Voyage Elite points.</p>
            <button className="primary-btn mt-6 w-full" onClick={() => navigate('auth')}>
              Sign In or Join
            </button>
          </div>
        ) : (
          <>
            {/* User Header */}
            <div className="profile-header stagger-1 animate-fade-in-up">
              <div className="profile-avatar-wrap">
                <img src={user.avatar} alt={user.name} className="profile-avatar" />
                <button className="edit-avatar-btn press">
                  <Icon name="edit" size={14} color="white" />
                </button>
              </div>
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-email">{user.email}</p>
          
          <div className="member-badge mt-2">
            Voyage Elite Member
          </div>
        </div>

            {/* Stats */}
            <div className="profile-stats mt-8 stagger-2 animate-fade-in-up">
              <Card className="stat-card">
                <div className="stat-val">{user.loyaltyPoints.toLocaleString()}</div>
                <div className="stat-label">Points</div>
              </Card>
          <Card className="stat-card">
            <div className="stat-val">12</div>
            <div className="stat-label">Trips</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-val">8</div>
            <div className="stat-label">Countries</div>
          </Card>
        </div>

            {/* Saved Travelers */}
            <section className="section mt-8 stagger-3 animate-fade-in-up">
              <div className="section-header">
                <h3 className="section-title">Saved Travelers</h3>
                <button className="text-btn">Add</button>
              </div>
              <Card className="traveler-list-card p-0">
                <div className="traveler-list-item">
                  <div className="traveler-list-info">
                    <h4>{user.name}</h4>
                    <p>Adult • Primary</p>
                  </div>
              <Icon name="edit" size={20} color="var(--text-tertiary)" />
            </div>
            <div className="traveler-list-item">
              <div className="traveler-list-info">
                <h4>Emma Smith</h4>
                <p>Adult</p>
              </div>
              <Icon name="edit" size={20} color="var(--text-tertiary)" />
            </div>
          </Card>
        </section>

            {/* Menu Items */}
            <section className="section mt-8 stagger-4 animate-fade-in-up">
              <Card className="menu-list-card p-0">
                <div className="menu-item" onClick={toggleTheme}>
                  <div className="menu-icon">
                    <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={20} color="var(--text-primary)" />
                  </div>
                  <span className="menu-label">Dark Mode</span>
                  <div className={`theme-toggle ${theme === 'dark' ? 'active' : ''}`}>
                    <div className="toggle-thumb" />
                  </div>
                </div>
                {menuItems.map((item, i) => (
                  <div key={i} className="menu-item press" onClick={() => {}}>
                    <div className="menu-icon">
                      <Icon name={item.icon} size={20} color="var(--text-primary)" />
                    </div>
                    <span className="menu-label">{item.label}</span>
                    {item.badge && <span className="menu-badge">{item.badge}</span>}
                    <Icon name="arrow-right" size={16} color="var(--text-tertiary)" />
                  </div>
                ))}
              </Card>
            </section>

            {/* Log Out */}
            <div className="logout-container mt-8 mb-4 stagger-5 animate-fade-in-up">
              <button className="logout-btn press" onClick={handleLogout}>Log Out</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
