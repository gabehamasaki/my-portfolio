import { Button } from 'hamasakis-ui/button';

interface ContactButtonProps {
  label: string;
  href: string;
}

export function ContactButton({ label, href }: ContactButtonProps) {
  return (
    <Button asChild className="uppercase tracking-wider">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </Button>
  );
}
