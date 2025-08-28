import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import AppRouter from './router/AppRouter';

function App() {
  return React.createElement(
    AuthProvider,
    null,
    React.createElement(AppRouter)
  );
}

export default App;