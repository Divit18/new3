import { useApp } from '../context/AppContext';
import { Icon } from './Icons';
import './TopBar.css';

export default function TopBar({ title, onBack, rightAction, transparent = false }) {
  const { goBack } = useApp();

  return (
    <div className={`top-bar ${transparent ? 'transparent' : 'glass'}`}>
      <button 
        className="top-bar-btn press" 
        onClick={onBack || goBack}
        aria-label="Go back"
      >
        <Icon name="back" size={24} />
      </button>
      
      {title && <h2 className="top-bar-title truncate">{title}</h2>}
      
      <div className="top-bar-right">
        {rightAction ? (
          rightAction
        ) : (
          <div style={{ width: 40 }} /> /* Placeholder for balance */
        )}
      </div>
    </div>
  );
}
