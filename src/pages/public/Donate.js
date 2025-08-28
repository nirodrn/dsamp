import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, CreditCard, Shield, Lock, ArrowLeft } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Donate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isRecurring, setIsRecurring] = useState(false);

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities',
    description: 'Providing clean drinking water access to remote villages in developing regions.',
    image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop',
    raised: 45000,
    goal: 75000,
    leader: 'Water for All Foundation'
  };

  const suggestedAmounts = [25, 50, 100, 250, 500, 1000];

  const handleAmountSelect = (selectedAmount) => {
    setAmount(selectedAmount.toString());
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to confirmation page
    navigate('/donation/confirmation', { 
      state: { 
        campaign: campaign,
        amount: amount || customAmount,
        isRecurring: isRecurring
      }
    });
  };

  const finalAmount = amount || customAmount;

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Header
    React.createElement('section', { className: 'gradient-bg text-white py-12' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('button', {
          onClick: () => navigate(-1),
          className: 'flex items-center text-white/80 hover:text-white mb-6 transition-colors'
        },
          React.createElement(ArrowLeft, { className: 'h-5 w-5 mr-2' }),
          'Back to Campaign'
        ),
        React.createElement('div', { className: 'text-center' },
          React.createElement('div', { className: 'flex justify-center mb-4' },
            React.createElement(Heart, { className: 'h-12 w-12' })
          ),
          React.createElement('h1', { className: 'text-3xl md:text-4xl font-bold mb-4' }, 'Make a Donation'),
          React.createElement('p', { className: 'text-xl opacity-90' }, 
            'Your contribution will make a real difference'
          )
        )
      )
    ),

    // Donation Form
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
          
          // Campaign Summary
          React.createElement('div', { className: 'lg:col-span-1' },
            React.createElement('div', { className: 'card sticky top-8' },
              React.createElement('img', {
                src: campaign.image,
                alt: campaign.title,
                className: 'w-full h-32 object-cover rounded-lg mb-4'
              }),
              React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-2' }, campaign.title),
              React.createElement('p', { className: 'text-gray-600 text-sm mb-4' }, campaign.description),
              React.createElement('div', { className: 'text-center py-4 bg-gray-50 rounded-lg' },
                React.createElement('div', { className: 'text-2xl font-bold text-primary mb-1' }, 
                  `$${campaign.raised.toLocaleString()}`
                ),
                React.createElement('div', { className: 'text-gray-600 text-sm' }, 
                  `raised of $${campaign.goal.toLocaleString()}`
                ),
                React.createElement('div', { className: 'text-green-600 font-medium text-sm mt-1' }, 
                  `${Math.round((campaign.raised / campaign.goal) * 100)}% funded`
                )
              ),
              React.createElement('div', { className: 'mt-4 pt-4 border-t border-gray-100' },
                React.createElement('p', { className: 'text-sm text-gray-500' }, 
                  `Organized by ${campaign.leader}`
                )
              )
            )
          ),

          // Donation Form
          React.createElement('div', { className: 'lg:col-span-2' },
            React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-6' },
              
              // Amount Selection
              React.createElement('div', { className: 'card' },
                React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-6' }, 'Choose Amount'),
                React.createElement('div', { className: 'grid grid-cols-3 gap-3 mb-6' },
                  suggestedAmounts.map(suggestedAmount =>
                    React.createElement('button', {
                      key: suggestedAmount,
                      type: 'button',
                      onClick: () => handleAmountSelect(suggestedAmount),
                      className: `p-4 border-2 rounded-lg font-semibold transition-colors ${
                        amount === suggestedAmount.toString()
                          ? 'border-primary bg-primary text-white'
                          : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                      }`
                    }, `$${suggestedAmount}`)
                  )
                ),
                React.createElement('div', null,
                  React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 
                    'Custom Amount'
                  ),
                  React.createElement('div', { className: 'relative' },
                    React.createElement('span', { className: 'absolute left-3 top-3 text-gray-500' }, '$'),
                    React.createElement('input', {
                      type: 'number',
                      value: customAmount,
                      onChange: handleCustomAmountChange,
                      placeholder: '0.00',
                      min: '1',
                      className: 'w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    })
                  )
                ),
                React.createElement('div', { className: 'mt-4' },
                  React.createElement('label', { className: 'flex items-center' },
                    React.createElement('input', {
                      type: 'checkbox',
                      checked: isRecurring,
                      onChange: (e) => setIsRecurring(e.target.checked),
                      className: 'mr-3 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded'
                    }),
                    React.createElement('span', { className: 'text-gray-700' }, 
                      'Make this a monthly recurring donation'
                    )
                  )
                )
              ),

              // Payment Method
              React.createElement('div', { className: 'card' },
                React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-6' }, 'Payment Method'),
                React.createElement('div', { className: 'space-y-4' },
                  React.createElement('label', { className: 'flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-colors' },
                    React.createElement('input', {
                      type: 'radio',
                      name: 'payment',
                      value: 'card',
                      checked: paymentMethod === 'card',
                      onChange: (e) => setPaymentMethod(e.target.value),
                      className: 'mr-3 h-4 w-4 text-primary focus:ring-primary'
                    }),
                    React.createElement(CreditCard, { className: 'h-5 w-5 mr-3 text-gray-600' }),
                    React.createElement('span', { className: 'font-medium' }, 'Credit/Debit Card')
                  ),
                  React.createElement('label', { className: 'flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-colors' },
                    React.createElement('input', {
                      type: 'radio',
                      name: 'payment',
                      value: 'paypal',
                      checked: paymentMethod === 'paypal',
                      onChange: (e) => setPaymentMethod(e.target.value),
                      className: 'mr-3 h-4 w-4 text-primary focus:ring-primary'
                    }),
                    React.createElement('div', { className: 'w-5 h-5 mr-3 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold' }, 'P'),
                    React.createElement('span', { className: 'font-medium' }, 'PayPal')
                  )
                )
              ),

              // Card Details (shown when card is selected)
              paymentMethod === 'card' && React.createElement('div', { className: 'card' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Card Details'),
                React.createElement('div', { className: 'space-y-4' },
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 
                      'Card Number'
                    ),
                    React.createElement('input', {
                      type: 'text',
                      placeholder: '1234 5678 9012 3456',
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    })
                  ),
                  React.createElement('div', { className: 'grid grid-cols-2 gap-4' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 
                        'Expiry Date'
                      ),
                      React.createElement('input', {
                        type: 'text',
                        placeholder: 'MM/YY',
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 
                        'CVV'
                      ),
                      React.createElement('input', {
                        type: 'text',
                        placeholder: '123',
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    )
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 
                      'Cardholder Name'
                    ),
                    React.createElement('input', {
                      type: 'text',
                      placeholder: 'John Doe',
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    })
                  )
                )
              ),

              // Security Notice
              React.createElement('div', { className: 'card bg-green-50 border-green-200' },
                React.createElement('div', { className: 'flex items-center' },
                  React.createElement(Shield, { className: 'h-6 w-6 text-green-600 mr-3' }),
                  React.createElement('div', null,
                    React.createElement('h3', { className: 'font-semibold text-green-800' }, 'Secure Donation'),
                    React.createElement('p', { className: 'text-green-700 text-sm' }, 
                      'Your payment information is encrypted and secure. We never store your card details.'
                    )
                  )
                )
              ),

              // Donation Summary
              finalAmount && React.createElement('div', { className: 'card bg-primary/5 border-primary/20' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Donation Summary'),
                React.createElement('div', { className: 'space-y-2' },
                  React.createElement('div', { className: 'flex justify-between' },
                    React.createElement('span', null, 'Donation Amount'),
                    React.createElement('span', { className: 'font-semibold' }, `$${finalAmount}`)
                  ),
                  React.createElement('div', { className: 'flex justify-between' },
                    React.createElement('span', null, 'Processing Fee'),
                    React.createElement('span', { className: 'font-semibold' }, `$${(parseFloat(finalAmount || 0) * 0.029).toFixed(2)}`)
                  ),
                  React.createElement('div', { className: 'border-t pt-2 flex justify-between text-lg font-bold' },
                    React.createElement('span', null, 'Total'),
                    React.createElement('span', { className: 'text-primary' }, 
                      `$${(parseFloat(finalAmount || 0) * 1.029).toFixed(2)}`
                    )
                  ),
                  isRecurring && React.createElement('p', { className: 'text-sm text-gray-600 mt-2' }, 
                    'This amount will be charged monthly until you cancel.'
                  )
                )
              ),

              // Submit Button
              React.createElement('button', {
                type: 'submit',
                disabled: !finalAmount,
                className: `w-full btn-primary text-lg py-4 ${
                  !finalAmount ? 'opacity-50 cursor-not-allowed' : ''
                }`
              },
                React.createElement(Lock, { className: 'h-5 w-5 mr-2' }),
                `Donate $${finalAmount || '0'} ${isRecurring ? 'Monthly' : 'Now'}`
              )
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Donate;