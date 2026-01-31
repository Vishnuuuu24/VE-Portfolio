import { rateLimit } from 'express-rate-limit';
import { sanitize } from 'isomorphic-dompurify';
import { generateNonce } from '../utils/crypto';

export const getSecurityHeaders = () => {
  const nonce = generateNonce();
  
  return {
    'Content-Security-Policy': `
      default-src 'none';
      script-src 'self' 'nonce-${nonce}' https://cdn.emailjs.com;
      style-src 'self' 'unsafe-inline';
      img-src 'self' https://res.cloudinary.com https://images.unsplash.com data:;
      media-src 'self' https://res.cloudinary.com;
      connect-src 'self' https://api.emailjs.com;
      frame-ancestors 'none';
      form-action 'self';
      base-uri 'self';
      upgrade-insecure-requests;
    `,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Cross-Origin-Embedder-Policy': 'require-corp',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin'
  };
};