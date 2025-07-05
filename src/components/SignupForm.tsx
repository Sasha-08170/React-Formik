import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { FormValues, FormErrors, FormTouched } from '../types/form.types';

// Custom hook for signup form
const useSignupForm = () => {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .min(2, 'First name must contain at least 2 characters')
      .max(50, 'First name must not exceed 50 characters')
      .matches(/^[a-z\s-]+$/i, 'First name can only contain letters, spaces and hyphens')
      .required('First name is required'),
    lastName: Yup.string()
      .min(2, 'Last name must contain at least 2 characters')
      .max(50, 'Last name must not exceed 50 characters')
      .matches(/^[a-z\s-]+$/i, 'Last name can only contain letters, spaces and hyphens')
      .required('Last name is required'),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
    },
    validationSchema,
    onSubmit: (values: FormValues, { setSubmitting, resetForm }) => {
      // Simulate data submission
      setTimeout(() => {
        console.log('Form submitted:', values);
        setSubmitting(false);
        resetForm();
        // Navigate to success page with parameters
        navigate(`/success?firstName=${encodeURIComponent(values.firstName)}&lastName=${encodeURIComponent(values.lastName)}`);
      }, 1000);
    },
  });

  return {
    formik,
    isSubmitting: formik.isSubmitting,
    errors: formik.errors as FormErrors,
    touched: formik.touched as FormTouched,
  };
};

const SignupForm: React.FC = () => {
  const { formik, isSubmitting, errors, touched } = useSignupForm();

  // Function to get error class
  const getInputClassName = (fieldName: keyof FormValues): string => {
    const baseClass = 'signup-form__input';
    const hasError = errors[fieldName] && touched[fieldName];
    return hasError ? `${baseClass} ${baseClass}--error` : baseClass;
  };

  return (
    <form className="signup-form" onSubmit={formik.handleSubmit}>
      <div className="signup-form__field">
        <label className="signup-form__label" htmlFor="firstName">
          First Name
        </label>
        <input
          className={getInputClassName('firstName')}
          id="firstName"
          name="firstName"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.firstName}
          placeholder="Enter your first name"
        />
        {errors.firstName && touched.firstName && (
          <div className="signup-form__error">{errors.firstName}</div>
        )}
      </div>

      <div className="signup-form__field">
        <label className="signup-form__label" htmlFor="lastName">
          Last Name
        </label>
        <input
          className={getInputClassName('lastName')}
          id="lastName"
          name="lastName"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.lastName}
          placeholder="Enter your last name"
        />
        {errors.lastName && touched.lastName && (
          <div className="signup-form__error">{errors.lastName}</div>
        )}
      </div>

      <button 
        className={`signup-form__button ${isSubmitting ? 'signup-form__button--disabled' : ''}`}
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

export default SignupForm;


