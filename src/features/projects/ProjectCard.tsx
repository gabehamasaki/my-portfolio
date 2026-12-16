import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from 'hamasakis-ui/badge';
import { Button } from 'hamasakis-ui/button';
import { Card, CardTitle } from 'hamasakis-ui/card';
import { Tooltip } from 'hamasakis-ui/tooltip';
import { ProjectImageCarousel } from './ProjectImageCarousel';

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  images?: string[];
  index: number;
}

export function ProjectCard({ title, description, tech, link, github, images, index }: ProjectCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      className="flex h-full flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      <Card className="flex-1 min-h-80 p-5">
        {images && images.length > 0 && <ProjectImageCarousel images={images} title={title} />}

        <div className="flex shrink-0 items-start justify-between gap-2">
          <CardTitle className="text-2xl">{title}</CardTitle>
          <div className="flex">
            {github && (
              <Button asChild icon variant="ghost" aria-label="GitHub">
                <a href={github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            )}
            {link && (
              <Button asChild icon variant="ghost" aria-label={title}>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
        </div>

        <p className="text-soft min-h-[4.5rem] flex-1 leading-relaxed">{description}</p>

        <div className="mt-auto flex shrink-0 flex-wrap gap-2">
          {tech.map((techLabel) => {
            const hint = t(`projects.techHints.${techLabel.toLowerCase()}`, { defaultValue: '' });
            const badge = (
              <Badge
                key={techLabel}
                className={`uppercase tracking-wider${hint ? ' cursor-help' : ''}`}
                tabIndex={hint ? 0 : undefined}
              >
                {techLabel}
              </Badge>
            );

            if (!hint) {
              return badge;
            }

            return (
              <Tooltip key={techLabel} content={<span className="block max-w-xs font-normal leading-relaxed">{hint}</span>}>
                {badge}
              </Tooltip>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
}
