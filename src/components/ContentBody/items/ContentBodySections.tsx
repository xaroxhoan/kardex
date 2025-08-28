import React from 'react';

interface IContentBodySectionProps {
  type: 'fixed' | 'scrollable';
  children?: any;
}

const Fixed: React.FC<IContentBodySectionProps> = ({ children }) => {
  return <div style={{ padding: '0 1rem' }}>{children}</div>;
};

const Scrollable: React.FC<IContentBodySectionProps> = ({ children }) => {
  return (
    <div id="scrollable" style={{ paddingBottom: '1rem' }}>
      {children}
    </div>
  );
};

Fixed.defaultProps = {
  type: 'fixed',
};

Scrollable.defaultProps = {
  type: 'scrollable',
};
export { Fixed, Scrollable };
