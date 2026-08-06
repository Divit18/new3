import './Skeleton.css';

export default function Skeleton({ className = '', style, type = 'text', width, height }) {
  const dynamicStyle = {
    ...style,
    width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
  };

  return (
    <div 
      className={`skeleton skeleton-${type} ${className}`} 
      style={dynamicStyle}
    />
  );
}
