import './Input.css';

export const Input = ({
  error,
  disabled = false,
  leftIcon,
  rightIcon,
  onChange,
  ...props
}) => {
  const inputClasses = [
    'input-field',
    error ? 'input-error' : '',
    disabled ? 'input-disabled' : '',
  ].filter(Boolean).join(' ');

  const handleChange = (event) => {
    if (disabled) return;
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <div className="input-container">
      {leftIcon && <span className="input-icon-left">{leftIcon}</span>}

      <input
        type="text"
        className={inputClasses}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />

      {rightIcon && <span className="input-icon-right">{rightIcon}</span>}

      {error && (
        <div role="alert" className="error-message">
          {error}
        </div>
      )}
    </div>
  );
};