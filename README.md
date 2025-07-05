# Signup Form - React + TypeScript

A modern signup form built with React, TypeScript, Formik, and React Router.

## Features

- ✅ **TypeScript** - Full type safety
- ✅ **Formik** - Form management and validation
- ✅ **Yup** - Schema validation
- ✅ **React Router** - Client-side routing
- ✅ **BEM CSS** - Modular CSS architecture
- ✅ **Responsive Design** - Mobile-friendly

## Project Structure

```
src/
├── components/
│   ├── SignupForm.tsx      # Main form component
│   ├── SuccessPage.tsx     # Success page component
│   └── TestComponent.tsx   # Test component
├── types/
│   └── form.types.ts       # TypeScript interfaces
├── App.tsx                 # Main app component
├── main.tsx               # Entry point
└── index.css              # Global styles
```

## TypeScript Interfaces

### FormValues
```typescript
interface FormValues {
  firstName: string;
  lastName: string;
}
```

### FormErrors
```typescript
interface FormErrors {
  firstName?: string;
  lastName?: string;
}
```

### FormTouched
```typescript
interface FormTouched {
  firstName?: boolean;
  lastName?: boolean;
}
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Form Validation Rules

- **First Name**: 2-50 characters, letters only
- **Last Name**: 2-50 characters, letters only
- Both fields are required

## Routing

- `/` - Signup form
- `/success` - Success page (with form data)

## Technologies Used

- React 19
- TypeScript
- Formik
- Yup
- React Router DOM
- Vite
- BEM CSS
