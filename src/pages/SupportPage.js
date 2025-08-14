import React from 'react';
import './SupportPage.css'; // Custom CSS for this page

const faqs = [
  {
    question: 'How can I contact support?',
    answer: 'You can contact support via email at support@yourapp.com or through our live chat.',
  },
  {
    question: 'What are the payment options?',
    answer: 'We accept all major credit cards, debit cards, and PayPal.',
  },
  {
    question: 'Is there a trial period?',
    answer: 'Yes, we offer a 7-day free trial for all our plans.',
  },
];

const SupportPage = () => {
  return (
    <div className="support-page-container">
      <h1 className="support-title">Support</h1>
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h3 className="faq-question">{faq.question}</h3>
              <p className="faq-answer">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="contact-section">
        <h2 className="contact-title">Contact Us</h2>
        <p className="contact-info">
          For further assistance, feel free to reach out to us at <a href="mailto:support@yourapp.com">support@yourapp.com</a>
        </p>
      </section>
    </div>
  );
};

export default SupportPage;
