import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import SignupForm from "./components/SignupForm";
import SuccessPage from "./components/SuccessPage";

// TypeScript interfaces
interface AppProps {
  // Component doesn't need props, but interface is defined for future extensibility
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <SignupForm />,
  },
  {
    path: "/success",
    element: <SuccessPage />,
  },
]);

const App: React.FC<AppProps> = () => {
  return <RouterProvider router={router} />;
};

export default App; 