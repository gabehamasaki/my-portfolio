import { TimelineItem } from 'hamasakis-ui/timeline';

interface ExperienceItemProps {
  title: string;
  company: string;
  period: string;
  description: string;
  companyWebsite?: string;
  companyLinkedIn?: string;
  linkedInLabel: string;
}

export function ExperienceItem({
  title,
  company,
  period,
  description,
  companyWebsite,
  companyLinkedIn,
  linkedInLabel,
}: ExperienceItemProps) {
  const subtitle = (
    <span className="text-lg flex flex-wrap items-center gap-x-2 gap-y-1">
      {companyWebsite ? (
        <a href={companyWebsite} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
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
    </span>
  );

  return (
    <TimelineItem title={title} subtitle={subtitle} period={period}>
      <p className="leading-relaxed">{description}</p>
    </TimelineItem>
  );
}
