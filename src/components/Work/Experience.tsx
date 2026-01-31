import React from 'react';
import { ExperienceSlider } from './ExperienceSlider';
import { ClientList } from './ClientList';

export const Experience = () => {
  return (
    <div className="space-y-12">
      <ExperienceSlider />
      <ClientList />
    </div>
  );
};