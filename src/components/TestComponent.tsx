import React from 'react';

interface TestComponentProps {
  message?: string;
}

const TestComponent: React.FC<TestComponentProps> = ({ message = "Hello TypeScript!" }) => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>{message}</h2>
      <p>TypeScript is working correctly!</p>
    </div>
  );
};

export default TestComponent; 