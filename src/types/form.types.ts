// Form field interfaces
export interface FormValues {
  firstName: string;
  lastName: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
}

export interface FormTouched {
  firstName?: boolean;
  lastName?: boolean;
}

// Form submission interface
export interface FormSubmissionData {
  firstName: string;
  lastName: string;
  submittedAt: Date;
}

// Form validation interface
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => string | undefined;
}

// Form field configuration interface
export interface FormFieldConfig {
  name: keyof FormValues;
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'password' | 'number';
  validation: ValidationRule;
}

// Success page data interface
export interface SuccessPageData {
  firstName: string;
  lastName: string;
  submissionId?: string;
} 