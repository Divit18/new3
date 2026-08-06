import './Card.css';

export default function Card({ 
  children, 
  variant = 'elevated', // elevated, glass, flat
  interactive = false,
  className = '',
  onClick,
  ...props 
}) {
  const classes = [
    'voyage-card',
    `card-${variant}`,
    interactive ? 'card-interactive card-lift' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classes} 
      onClick={onClick}
      role={interactive || onClick ? 'button' : undefined}
      tabIndex={interactive || onClick ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
