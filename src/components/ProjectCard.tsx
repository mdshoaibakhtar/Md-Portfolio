import React from 'react';
import { Project } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden h-full flex flex-col bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
        <div className="aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary" className="capitalize">
              {project.category}
            </Badge>
          </div>
          <CardTitle className="text-xl dark:text-white">{project.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-neutral-600 dark:text-neutral-400 text-sm line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          {project.link && (
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <a href={project.link} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Demo
              </a>
            </Button>
          )}
          {project.github && (
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4 mr-2" />
                Code
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
};
