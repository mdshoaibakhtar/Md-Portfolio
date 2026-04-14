import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Github, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4 dark:text-white">Md Shoaib Akhtar</h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-md">
              Full Stack Developer specializing in building high-performance web applications.
              Let's build something amazing together.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-400 hover:text-blue-600 transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-blue-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-blue-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-neutral-600 dark:text-neutral-400">
                <Phone className="h-4 w-4 mr-3 text-blue-600" />
                <a href="tel:+919905109322">+91 9905109322</a>
              </li>
              <li className="flex items-center text-neutral-600 dark:text-neutral-400">
                <Mail className="h-4 w-4 mr-3 text-blue-600" />
                <a href="mailto:imdshoaibakhtar@gmail.com">imdshoaibakhtar@gmail.com</a>
              </li>
              <li className="flex items-center text-neutral-600 dark:text-neutral-400">
                <MapPin className="h-4 w-4 mr-3 text-blue-600" />
                <span>Kolkata, Sector V</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/919905109322" className="flex items-center text-neutral-600 dark:text-neutral-400 hover:text-blue-600">
                  <MessageSquare className="h-4 w-4 mr-3" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Kolkata+Sector+V" target="_blank" rel="noreferrer" className="flex items-center text-neutral-600 dark:text-neutral-400 hover:text-blue-600">
                  <MapPin className="h-4 w-4 mr-3" />
                  Map Location
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8 text-center">
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            © {new Date().getFullYear()} Md Shoaib Akhtar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
