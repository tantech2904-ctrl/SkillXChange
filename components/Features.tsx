"use client";

import { Repeat, Coins, Zap, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Repeat,
    title: "Skill Swapping",
    description: "Directly exchange skills with peers. You teach design, they teach coding — fair and simple.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Coins,
    title: "SkillCoins Economy",
    description: "Our internal currency rewards teaching and encourages active participation in the community.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Zap,
    title: "Real-time Matching",
    description: "Smart algorithms match you with ideal skill partners based on your interests and goals.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Calendar,
    title: "Community Events",
    description: "Join group workshops, skill sprints, and networking events to level up together.",
    color: "from-emerald-500 to-teal-500",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Seamless Exchange
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to connect, teach, and learn — all in one platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;