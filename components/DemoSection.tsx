// components/DemoSection.tsx
"use client";

import { Play } from "lucide-react";
import { motion } from "framer-motion";

const DemoSection = () => {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SkillXChange
            </span>{" "}
            in Action
          </h2>
          <p className="text-xl text-gray-600">
            Watch how easy it is to exchange skills and grow your network
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <div className="aspect-video bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-8 h-8 text-indigo-600 ml-1" />
                </div>
              </div>
              {/* Mock UI overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 text-white text-sm">
                <p className="font-medium">Demo Preview: Skill Matching in Action</p>
                <p className="text-white/70 text-xs">Click to watch walkthrough</p>
              </div>
            </div>
            <div className="p-6 bg-white">
              <div className="flex gap-4 items-center justify-between flex-wrap">
                <div>
                  <h3 className="font-semibold text-gray-900">Interactive Demo</h3>
                  <p className="text-gray-500 text-sm">See how SkillCoins work and how to find your perfect skill match</p>
                </div>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">2:34 min</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoSection;