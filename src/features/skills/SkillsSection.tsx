import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Window } from 'hamasakis-ui/window';
import { SkillCategory } from './SkillCategory';

const SKILL_CATEGORIES = [
    {
        titleKey: 'Languages & Frameworks',
        skills: ['PHP', 'Golang', 'Laravel', 'Gin & Fiber', 'Node.js'],
    },
    {
        titleKey: 'Frontend',
        skills: ['React.js', 'Vue.js', 'React Native'],
    },
    {
        titleKey: 'Architecture',
        skills: ['Design Patterns', 'SOLID', 'Hexagonal', 'Clean Architecture', 'Microservices'],
    },
    {
        titleKey: 'Database',
        skills: ['MySQL', 'PostgreSQL', 'Redis'],
    },
    {
        titleKey: 'Cloud & Infra',
        skills: ['Azure', 'AWS', 'Kubernetes', 'Docker', 'DevOps'],
    },
    {
        titleKey: 'Integration',
        skills: ['REST APIs', 'Kafka', 'Event Hub', 'Event-Driven'],
    },
];

export function SkillsSection() {
    const { t } = useTranslation();

    return (
        <section className="portfolio-section px-4 md:px-8 py-16 md:py-20">
            <motion.div
                className="max-w-6xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
            >
                <Window title={t('skills.title')}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 py-4">
                        {SKILL_CATEGORIES.map((category, index) => (
                            <SkillCategory
                                key={category.titleKey}
                                title={category.titleKey}
                                skills={category.skills}
                                index={index}
                            />
                        ))}
                    </div>
                </Window>
            </motion.div>
        </section>
    );
}
