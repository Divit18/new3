import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import './Toast.css';

export default function Toast({ message, type, onClose, duration }) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Start closing animation 300ms before it's actually removed
    const timer = setTimeout(() => {
      setIsClosing(true);
    }, duration - 300);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return <Icon name="check" size={16} color="var(--color-success)" />;
      case 'error': return <Icon name="x" size={16} color="var(--color-danger)" />;
      default: return <Icon name="info" size={16} color="var(--color-primary)" />;
    }
  };

  return (
    <div className={`toast toast-${type} ${isClosing ? 'toast-exit' : 'toast-enter'}`}>
      <div className="toast-icon">
        {getIcon()}
      </div>
      <div className="toast-message">{message}</div>
      <button className="toast-close" onClick={handleClose}>
        <Icon name="x" size={16} />
      </button>
    </div>
  );
}
