import './Badge.css';

export const Badge = ({
  children,
  status,
  isPill = false,
  ...props
}) => {
  const badgeClasses = [
    'badge',
    status ? `badge-${status}` : '',
    isPill ? 'badge-pill' : ''
  ].filter(Boolean).join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
};