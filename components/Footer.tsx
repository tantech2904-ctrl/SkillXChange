// components/Footer.tsx
"use client";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SkillXChange
            </p>
            <p className="text-sm text-gray-500 mt-1">Exchange skills, not money.</p>
          </div>
          
          <div className="flex gap-8 text-sm text-gray-600">
            <a href="#" className="hover:text-indigo-600 transition-colors duration-200">
              About
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-200">
              Privacy
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-200">
              Terms
            </a>
          </div>
          
          <div className="text-sm text-gray-400">
            © {new Date().getFullYear()} SkillXChange. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;