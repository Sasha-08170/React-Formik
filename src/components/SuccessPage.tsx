import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

// TypeScript interfaces
interface SuccessPageProps {
  // Component doesn't need props, but interface is defined for future extensibility
}

const SuccessPage: React.FC<SuccessPageProps> = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const firstName: string = searchParams.get('firstName') || '';
  const lastName: string = searchParams.get('lastName') || '';

  const handleGoBack = (): void => {
    navigate('/');
  };

  return (
    <div className="success-page">
      <div className="success-page__content">
        <div className="success-page__icon">✅</div>
        <h1 className="success-page__title">Registration Successful!</h1>
        <p className="success-page__message">
          Thank you, {firstName} {lastName}! Your form has been successfully submitted.
        </p>
        <button
          className="success-page__button"
          onClick={handleGoBack}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default SuccessPage; 