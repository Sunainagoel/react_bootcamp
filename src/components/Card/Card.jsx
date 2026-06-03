import './Card.css';

export const Card = ({ children, ...props }) => {
  return (
    <div className="card" {...props}>
      {children}
    </div>
  );
};

Card.Header = ({ children, ...props }) => {
  return (
    <div className="card-header" {...props}>
      {children}
    </div>
  );
};

Card.Body = ({ children, ...props }) => {
  return (
    <div className="card-body" {...props}>
      {children}
    </div>
  );
};

Card.Footer = ({ children, ...props }) => {
  return (
    <div className="card-footer" {...props}>
      {children}
    </div>
  );
};