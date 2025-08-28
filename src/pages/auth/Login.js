import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('donor');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock login - just set the role and redirect
    login(selectedRole, {
      name: selectedRole === 'donor' ? 'John Doe' : selectedRole === 'leader' ? 'Sarah Johnson' : 'Admin User',
      email: email
    });
    
    // Redirect based on role
    switch (selectedRole) {
      case 'donor':
        navigate('/donor/dashboard');
        break;
      case 'leader':
        navigate('/leader/dashboard');
        break;
      case 'admin':
        navigate('/admin/dashboard');
        break;
      default:
        navigate('/');
    }
  };

  const demoAccounts = [
    { role: 'donor', email: 'donor@demo.com', name: 'John Doe' },
    { role: 'leader', email: 'leader@demo.com', name: 'Sarah Johnson' },
    { role: 'admin', email: 'admin@demo.com', name: 'Admin User' }
  ];

  const handleDemoLogin = (account) => {
    setEmail(account.email);
    setPassword('demo123');
    setSelectedRole(account.role);
    
    // Auto-login after a short delay
    setTimeout(() => {
      login(account.role, {
        name: account.name,
        email: account.email
      });
      
      switch (account.role) {
        case 'donor':
          navigate('/donor/dashboard');
          break;
        case 'leader':
          navigate('/leader/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/');
      }
    }, 500);
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-md mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'text-center mb-8' },
            React.createElement('div', { className: 'flex justify-center mb-4' },
              React.createElement(Heart, { className: 'h-12 w-12 text-primary' })
            ),
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Welcome Back'),
            React.createElement('p', { className: 'text-gray-600' }, 'Sign in to your CharityConnect account')
          ),

          // Demo Accounts
          React.createElement('div', { className: 'mb-6 p-4 bg-blue-50 rounded-lg' },
            React.createElement('h3', { className: 'text-sm font-semibold text-blue-800 mb-3' }, 'Demo Accounts (Click to Login)'),
            React.createElement('div', { className: 'space-y-2' },
              demoAccounts.map(account =>
                React.createElement('button', {
                  key: account.role,
                  onClick: () => handleDemoLogin(account),
                  className: 'w-full text-left p-2 bg-white rounded border hover:bg-blue-50 transition-colors'
                },
                  React.createElement('div', { className: 'font-medium text-blue-900 capitalize' }, `${account.role} - ${account.name}`),
                  React.createElement('div', { className: 'text-xs text-blue-600' }, account.email)
                )
              )
            )
          ),

          React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-6' },
            // Role Selection
            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-3' }, 'Login as'),
              React.createElement('div', { className: 'grid grid-cols-3 gap-2' },
                ['donor', 'leader', 'admin'].map(role =>
                  React.createElement('button', {
                    key: role,
                    type: 'button',
                    onClick: () => setSelectedRole(role),
                    className: `p-3 text-sm font-medium rounded-lg border-2 transition-colors capitalize ${
                      selectedRole === role
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                    }`
                  }, role)
                )
              )
            ),

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Email'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Mail, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: 'email',
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  required: true,
                  className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Enter your email'
                })
              )
            ),

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Password'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Lock, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: showPassword ? 'text' : 'password',
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  required: true,
                  className: 'w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Enter your password'
                }),
                React.createElement('button', {
                  type: 'button',
                  onClick: () => setShowPassword(!showPassword),
                  className: 'absolute right-3 top-3 text-gray-400 hover:text-gray-600'
                },
                  showPassword 
                    ? React.createElement(EyeOff, { className: 'h-5 w-5' })
                    : React.createElement(Eye, { className: 'h-5 w-5' })
                )
              )
            ),

            React.createElement('div', { className: 'flex items-center justify-between' },
              React.createElement('label', { className: 'flex items-center' },
                React.createElement('input', {
                  type: 'checkbox',
                  className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded'
                }),
                React.createElement('span', { className: 'ml-2 text-sm text-gray-600' }, 'Remember me')
              ),
              React.createElement('a', { href: '#', className: 'text-sm text-primary hover:text-primary/80' }, 
                'Forgot password?'
              )
            ),

            React.createElement('button', {
              type: 'submit',
              className: 'w-full btn-primary'
            }, 'Sign In'),

            React.createElement('div', { className: 'text-center' },
              React.createElement('span', { className: 'text-gray-600' }, 'Don\'t have an account? '),
              React.createElement(Link, {
                to: '/register',
                className: 'text-primary hover:text-primary/80 font-medium'
              }, 'Sign up')
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Login;