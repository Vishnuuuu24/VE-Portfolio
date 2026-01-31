import React from 'react';
import Section from '../Section';
import { Portfolio } from './Portfolio';
import { Experience } from './Experience';

const Work = () => {
  return (
    <Section id="work" className="bg-transparent">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-12">Experience & Work</h2>
        <Experience />
        <Portfolio />
      </div>
    </Section>
  );
};

export default Work;