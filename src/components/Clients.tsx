import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from './Section';
import { clients } from '../data/clients';

/**
 * Get project type badge based on client name
 */
const getProjectType = (name: string): string => {
    if (name.includes('Podcast')) return 'Podcast';
    if (name.includes('INVINCIA') || name.includes('Summit')) return 'Event';
    if (name.includes('Clothing') || name.includes('PICO')) return 'Brand';
    return 'Project';
};

/**
 * Clients - Premium client cards with staggered reveal
 */
const Clients: React.FC = () => {
    const [headerRef, headerInView] = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    return (
        <Section id="clients">
            <div className="container mx-auto px-6">
                {/* Section header */}
                <motion.div
                    ref={headerRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <span
                        className="text-caption uppercase tracking-[0.2em]"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Experience
                    </span>
                    <h2
                        className="text-heading text-3xl md:text-4xl mt-2"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        Clients & Projects
                    </h2>
                </motion.div>

                {/* Client grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {clients.map((client, index) => {
                        const [ref, inView] = useInView({
                            threshold: 0.2,
                            triggerOnce: true,
                        });

                        const projectType = getProjectType(client.name);

                        return (
                            <motion.div
                                key={client.name}
                                ref={ref}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div
                                    className="h-full p-6 rounded-2xl transition-all duration-300"
                                    style={{
                                        backgroundColor: 'var(--bg-elevated)',
                                        border: '1px solid var(--border-subtle)',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = 'var(--border-visible)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                    }}
                                >
                                    {/* Project type badge */}
                                    <span
                                        className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider mb-4"
                                        style={{
                                            color: 'var(--accent-brass)',
                                            backgroundColor: 'rgba(168, 152, 120, 0.1)'
                                        }}
                                    >
                                        {projectType}
                                    </span>

                                    <h3
                                        className="text-lg font-light"
                                        style={{ color: 'var(--text-primary)' }}
                                    >
                                        {client.name}
                                    </h3>

                                    <p
                                        className="mt-3 text-sm leading-relaxed"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {client.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
};

export default Clients;
