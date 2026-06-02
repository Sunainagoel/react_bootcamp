import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  isDisabled = false,
  isLoading = false,
  onClick,
  ...props
}) => {
  const classNames = [
    'btn',
    `btn-${variant}`,
    isDisabled ? 'btn-disabled' : '',
    isLoading ? 'btn-loading' : ''
  ].filter(Boolean).join(' ');

  const shouldBeDisabled = isDisabled || isLoading;

  const handleClick = (event) => {
    if (shouldBeDisabled) {
      event.preventDefault();
      return;
    }
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      className={classNames}
      disabled={shouldBeDisabled}
      onClick={handleClick}
      {...props}
    >
      {isLoading && <span data-testid="spinner" className="spinner" />}
      {children}
    </button>
  );
};