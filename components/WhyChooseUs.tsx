// components/WhyChooseUs.tsx
"use client";

import { DollarSign, Users, Network, Clock } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: DollarSign,
    title: "No Money Required",
    description: "Exchange skills, not cash. Everyone has something valuable to share regardless of budget.",
  },
  {
    icon: Users,
    title: "Learn from Real People",
    description: "Connect with passionate individuals, not pre-recorded courses. Get real feedback and mentorship.",
  },
  {
    icon: Network,
    title: "Build Your Network",
    description: "Grow a community of like-minded learners and teachers who support your journey.",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Learn at your own pace, on your schedule. One-on-one sessions or group workshops — you choose.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SkillXChange?
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            A better way to grow — together, without barriers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-all duration-300 group"
            >
              <div className="flex-shrink-0">
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;