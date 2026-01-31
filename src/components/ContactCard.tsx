import React from 'react';
import { LucideIcon } from 'lucide-react';
import GradientContainer from './GradientContainer';

interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  content: string;
  href: string;
  target?: string;
  rel?: string;
}

export const ContactCard: React.FC<ContactCardProps> = ({ 
  icon: Icon, 
  title, 
  content, 
  href,
  target,
  rel 
}) => (
  <GradientContainer>
    <a
      href={href}
      target={target}
      rel={rel}
      className="block p-8 transition-transform hover:-translate-y-1"
    >
      <div className="flex flex-col items-center text-center">
        <Icon className="h-8 w-8 text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-300">{content}</p>
      </div>
    </a>
  </GradientContainer>
);