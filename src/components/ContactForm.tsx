import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { contactSchema, sanitizeInput } from '../utils/validation';
import { emailConfig } from '../config/emailjs';

const SUBMISSION_LIMIT = 5;
const SUBMISSION_WINDOW = 3600000; // 1 hour

/**
 * ContactForm - Premium glassmorphism form
 */
export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [submissionCount, setSubmissionCount] = useState(0);
  const [lastSubmission, setLastSubmission] = useState(0);
  const [validationError, setValidationError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    try {
      const now = Date.now();
      if (now - lastSubmission < SUBMISSION_WINDOW) {
        if (submissionCount >= SUBMISSION_LIMIT) {
          setStatus('rate-limit');
          return;
        }
      } else {
        setSubmissionCount(0);
      }

      const sanitizedData = {
        name: sanitizeInput(formData.name),
        email: sanitizeInput(formData.email),
        message: sanitizeInput(formData.message)
      };

      const parseResult = contactSchema.safeParse(sanitizedData);

      if (!parseResult.success) {
        setValidationError(parseResult.error.errors[0]?.message || 'Please check your input');
        return;
      }

      setStatus('sending');

      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          from_name: sanitizedData.name,
          from_email: sanitizedData.email,
          message: sanitizedData.message
        }
      );

      setSubmissionCount(prev => prev + 1);
      setLastSubmission(now);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  const inputStyles = (fieldName: string) => ({
    backgroundColor: 'transparent',
    borderColor: focusedField === fieldName ? 'var(--border-focus)' : 'var(--border-subtle)',
    color: 'var(--text-primary)'
  });

  return (
    <div
      className="p-8 rounded-2xl"
      style={{
        backgroundColor: 'var(--bg-glass)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
        {/* Name field */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm mb-2 transition-colors"
            style={{
              color: focusedField === 'name' ? 'var(--text-primary)' : 'var(--text-secondary)'
            }}
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none"
            style={inputStyles('name')}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            placeholder="Your name"
          />
        </div>

        {/* Email field */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm mb-2 transition-colors"
            style={{
              color: focusedField === 'email' ? 'var(--text-primary)' : 'var(--text-secondary)'
            }}
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none"
            style={inputStyles('email')}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            placeholder="your@email.com"
          />
        </div>

        {/* Message field */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm mb-2 transition-colors"
            style={{
              color: focusedField === 'message' ? 'var(--text-primary)' : 'var(--text-secondary)'
            }}
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none resize-none"
            style={inputStyles('message')}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField(null)}
            placeholder="Tell me about your project..."
          />
        </div>

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          className="w-full py-4 rounded-lg font-light text-sm uppercase tracking-wider transition-all duration-300 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--accent-brass)',
            color: 'var(--bg-void)',
          }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </motion.button>

        {/* Status messages */}
        <div role="alert" aria-live="polite" className="text-center text-sm">
          {validationError && (
            <p style={{ color: '#c97a7a' }}>{validationError}</p>
          )}
          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ color: 'var(--accent-champagne)' }}
            >
              Message sent successfully! I'll get back to you soon.
            </motion.p>
          )}
          {status === 'error' && (
            <p style={{ color: '#c97a7a' }}>Failed to send. Please try again.</p>
          )}
          {status === 'rate-limit' && (
            <p style={{ color: 'var(--text-muted)' }}>Too many messages. Please try again later.</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;