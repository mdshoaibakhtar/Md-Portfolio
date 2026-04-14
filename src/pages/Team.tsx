import React from 'react';
import { teamMembers } from '@/services/mockData';
import { Github, Linkedin, Twitter } from 'lucide-react';

export const Team = () => {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6">Meet the Team</h1>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          A dedicated group of professionals working together to bring your ideas to life.
        </p>
      </div>

      <div className="flex justify-center">
        {teamMembers.map((member) => (
          <div key={member.id} className="max-w-sm text-center">
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-blue-600 rounded-2xl rotate-6 group-hover:rotate-3 transition-transform duration-300" />
              <img
                src={member.image}
                alt={member.name}
                className="relative z-10 w-full aspect-square object-cover rounded-2xl shadow-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="text-2xl font-bold dark:text-white mb-2">{member.name}</h2>
            <p className="text-blue-600 font-medium mb-4">{member.role}</p>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              {member.bio}
            </p>
            <div className="flex justify-center space-x-4">
              {member.socials.github && (
                <a href={member.socials.github} className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-blue-600 transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              )}
              {member.socials.linkedin && (
                <a href={member.socials.linkedin} className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-blue-600 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {member.socials.twitter && (
                <a href={member.socials.twitter} className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-blue-600 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
