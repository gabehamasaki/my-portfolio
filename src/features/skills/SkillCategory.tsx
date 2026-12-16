import { motion } from 'motion/react';
import { Card, CardContent, CardTitle } from 'hamasakis-ui/card';
import { Separator } from 'hamasakis-ui/separator';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  index: number;
}

export function SkillCategory({ title, skills, index }: SkillCategoryProps) {
  return (
    <motion.div
      className="flex h-full flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      <Card className="flex-1">
        <CardTitle className="text-base uppercase tracking-wider">{title}</CardTitle>
        <Separator />
        <CardContent>
          <ul className="space-y-2">
            {skills.map((skill) => (
              <li key={skill} className="text-soft flex items-center gap-2">
                <span className="size-1.5 flex-none bg-lamp-shade" />
                {skill}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
