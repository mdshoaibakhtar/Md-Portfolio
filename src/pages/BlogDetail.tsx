import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '@/services/mockData';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User } from 'lucide-react';

export const BlogDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <Button asChild>
          <Link to="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <Button variant="ghost" className="mb-8" asChild>
        <Link to="/blog">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Link>
      </Button>

      <div className="aspect-video overflow-hidden rounded-2xl mb-8">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6">{post.title}</h1>
      
      <div className="flex items-center space-x-6 text-neutral-500 mb-12 pb-8 border-b border-neutral-200 dark:border-neutral-800">
        <span className="flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          {post.date}
        </span>
        <span className="flex items-center">
          <User className="h-4 w-4 mr-2" />
          {post.author}
        </span>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
          {post.content}
        </p>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>
  );
};
