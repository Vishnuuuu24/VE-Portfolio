import React from 'react';
import { Mail, Phone, Instagram } from 'lucide-react';
import { ContactCard } from './ContactCard';

export const ContactInfo = () => {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <ContactCard
        icon={Mail}
        title="Email"
        content="Vishnuuu24@gmail.com"
        href="mailto:Vishnuuu24@gmail.com"
      />
      <ContactCard
        icon={Phone}
        title="Phone"
        content="+91 8550002529"
        href="tel:+918550002529"
      />
      <ContactCard
        icon={Instagram}
        title="Instagram"
        content="Follow me"
        href="https://www.instagram.com/theeditsclub?igsh=MWZxam5pOXgxYjF5Yw%3D%3D&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
      />
    </div>
  );
};