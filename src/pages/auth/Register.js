import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, User, Mail, Lock, Eye, EyeOff, Phone } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (!agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    
    // Mock registration - automatically log in as donor
    login('donor', {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email
    });
    
    navigate('/donor/dashboard');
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
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Join CharityConnect'),
            React.createElement('p', { className: 'text-gray-600' }, 'Create your account and start making a difference')
          ),

          React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-6' },
            React.createElement('div', { className: 'grid grid-cols-2 gap-4' },
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'First Name'),
                React.createElement('div', { className: 'relative' },
                  React.createElement(User, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                  React.createElement('input', {
                    type: 'text',
                    name: 'firstName',
                    value: formData.firstName,
                    onChange: handleChange,
                    required: true,
                    className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                    placeholder: 'John'
                  })
                )
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Last Name'),
                React.createElement('input', {
                  type: 'text',
                  name: 'lastName',
                  value: formData.lastName,
                  onChange: handleChange,
                  required: true,
                  className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Doe'
                })
              )
            ),

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Email'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Mail, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: 'email',
                  name: 'email',
                  value: formData.email,
                  onChange: handleChange,
                  required: true,
                  className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'john@example.com'
                })
              )
            ),

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Phone Number'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Phone, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: 'tel',
                  name: 'phone',
                  value: formData.phone,
                  onChange: handleChange,
                  className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: '+1 (555) 123-4567'
                })
              )
            ),

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Password'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Lock, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: showPassword ? 'text' : 'password',
                  name: 'password',
                  value: formData.password,
                  onChange: handleChange,
                  required: true,
                  className: 'w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Create a strong password'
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

            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Confirm Password'),
              React.createElement('div', { className: 'relative' },
                React.createElement(Lock, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                React.createElement('input', {
                  type: showConfirmPassword ? 'text' : 'password',
                  name: 'confirmPassword',
                  value: formData.confirmPassword,
                  onChange: handleChange,
                  required: true,
                  className: 'w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Confirm your password'
                }),
                React.createElement('button', {
                  type: 'button',
                  onClick: () => setShowConfirmPassword(!showConfirmPassword),
                  className: 'absolute right-3 top-3 text-gray-400 hover:text-gray-600'
                },
                  showConfirmPassword 
                    ? React.createElement(EyeOff, { className: 'h-5 w-5' })
                    : React.createElement(Eye, { className: 'h-5 w-5' })
                )
              )
            ),

            React.createElement('div', { className: 'flex items-start' },
              React.createElement('input', {
                type: 'checkbox',
                checked: agreeToTerms,
                onChange: (e) => setAgreeToTerms(e.target.checked),
                className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mt-1'
              }),
              React.createElement('div', { className: 'ml-3 text-sm' },
                React.createElement('span', { className: 'text-gray-600' }, 'I agree to the '),
                React.createElement(Link, {
                  to: '/policies',
                  className: 'text-primary hover:text-primary/80'
                }, 'Terms of Service'),
                React.createElement('span', { className: 'text-gray-600' }, ' and '),
                React.createElement(Link, {
                  to: '/policies',
                  className: 'text-primary hover:text-primary/80'
                }, 'Privacy Policy')
              )
            ),

            React.createElement('button', {
              type: 'submit',
              className: 'w-full btn-primary'
            }, 'Create Account'),

            React.createElement('div', { className: 'text-center' },
              React.createElement('span', { className: 'text-gray-600' }, 'Already have an account? '),
              React.createElement(Link, {
                to: '/login',
                className: 'text-primary hover:text-primary/80 font-medium'
              }, 'Sign in')
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Register;