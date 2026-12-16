import { motion } from 'motion/react';
import { Badge } from 'hamasakis-ui/badge';

interface ExperienceItemProps {
  title: string;
  company: string;
  period: string;
  description: string;
  index: number;
  companyWebsite?: string;
  companyLinkedIn?: string;
  linkedInLabel: string;
}

export function ExperienceItem({
  title,
  company,
  period,
  description,
  index,
  companyWebsite,
  companyLinkedIn,
  linkedInLabel,
}: ExperienceItemProps) {
  return (
    <motion.div
      className="relative pl-8 pb-12 last:pb-0"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      <div className="absolute left-0 top-2 bottom-0 w-[3px] -translate-x-1/2 bg-line" />
      <div className="absolute left-0 top-1 size-3.5 -translate-x-1/2 border-[3px] border-line bg-lamp" />

      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
          <div>
            <h3 className="font-display text-xl md:text-2xl">{title}</h3>
            <p className="text-soft text-lg flex flex-wrap items-center gap-x-2 gap-y-1">
              {companyWebsite ? (
                <a
                  href={companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {company}
                </a>
              ) : (
                company
              )}
              {companyLinkedIn ? (
                <a
                  href={companyLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline underline-offset-4"
                  aria-label={`${linkedInLabel}: ${company}`}
                >
                  LinkedIn
                </a>
              ) : null}
            </p>
          </div>
          <Badge className="self-start uppercase tracking-wider">{period}</Badge>
        </div>
        <p className="text-soft leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
