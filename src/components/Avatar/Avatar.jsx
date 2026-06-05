import { useState } from 'react';
import './Avatar.css';

export const Avatar = ({
  src,
  alt = 'User Avatar',
  initials,
  size,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  const containerClasses = [
    'avatar',
    size ? `avatar-${size}` : '',
    (!src || hasError) ? 'avatar-initials' : ''
  ].filter(Boolean).join(' ');

  const showFallback = !src || hasError;

  return (
    <div className={containerClasses} {...props}>
      {showFallback ? (
        <span className="avatar-text">{initials}</span>
      ) : (
        <img
          src={src}
          alt={alt}
          className="avatar-image"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};

Avatar.Group = ({ children, ...props }) => {
  return (
    <div className="avatar-group" {...props}>
      {children}
    </div>
  );
};