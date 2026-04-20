// components/CallToAction.tsx
"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const CallToAction = () => {
  return (
    <section id="join" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-grid-white/10" />
          <div className="relative py-16 px-6 md:py-20 md:px-12 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Join the movement</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto">
              Start Exchanging Skills Today
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              No fees, no subscriptions. Just pure skill exchange. Join thousands of learners and teachers already on SkillXChange.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-indigo-600 bg-white hover:bg-gray-50 transition-all duration-200 transform hover:scale-105"
              >
                Join Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-base font-medium rounded-full text-white hover:bg-white/10 transition-all duration-200"
              >
                Learn More
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;