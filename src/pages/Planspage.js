import React from 'react';
import './PlansPage.css'; // Custom CSS for this page

const plans = [
  {
    title: 'Basic Plan',
    price: '₹499/month',
    features: [
      'Access to Basic Features',
      '5GB Storage',
      'Email Support',
      '1 User',
    ],
    buttonText: 'Get Started',
    isPopular: false,
  },
  {
    title: 'Pro Plan',
    price: '₹999/month',
    features: [
      'Access to Pro Features',
      '50GB Storage',
      'Priority Email Support',
      '5 Users',
    ],
    buttonText: 'Get Pro',
    isPopular: true,
  },
  {
    title: 'Enterprise Plan',
    price: '₹1999/month',
    features: [
      'Access to All Features',
      '200GB Storage',
      '24/7 Support',
      'Unlimited Users',
    ],
    buttonText: 'Contact Us',
    isPopular: false,
  },
];

const PlansPage = () => {
  return (
    <div className="plans-page-container">
      <h1 className="plans-title">Choose Your Plan</h1>
      <div className="plans-list">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`plan-item ${plan.isPopular ? 'popular' : ''}`}
          >
            <h3 className="plan-title">{plan.title}</h3>
            <p className="plan-price">{plan.price}</p>
            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button className="plan-button">{plan.buttonText}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansPage;
