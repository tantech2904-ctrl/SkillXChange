// components/Contact.tsx
"use client";

import { Mail, Linkedin, Twitter, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h3>
            <p className="text-gray-600">Have questions? We'd love to hear from you.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <a
              href="mailto:tanish.24bce7948@vitapstudent.ac.in"
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200"
            >
              <Mail className="w-5 h-5" />
              <span className="font-medium">contact@skillxchange.com</span>
            </a>
            
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 text-gray-500 hover:text-indigo-600 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 text-gray-500 hover:text-indigo-600 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 text-gray-500 hover:text-indigo-600 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;