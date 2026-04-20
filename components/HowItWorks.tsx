// components/HowItWorks.tsx
"use client";

import { UserPlus, BookOpen, Coins, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: UserPlus,
    title: "Create Profile",
    description: "Sign up and build your skill profile. List what you can teach and what you want to learn.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BookOpen,
    title: "Teach a Skill",
    description: "Share your expertise by offering sessions, workshops, or tutorials in your domain.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Coins,
    title: "Earn SkillCoins",
    description: "Get SkillCoins for every session you teach. Use them to unlock learning opportunities.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: GraduationCap,
    title: "Learn New Skills",
    description: "Spend SkillCoins to learn from others. Expand your horizons without spending money.",
    color: "from-emerald-500 to-teal-500",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">SkillXChange</span> Works
          </h2>
          <p className="text-xl text-gray-600">
            Four simple steps to start exchanging skills and growing together
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl blur" />
              <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} text-white mb-5`}>
                  <step.icon className="w-6 h-6" />
                </div>
                <div className="absolute top-4 right-4 text-4xl font-bold text-gray-100">0{index + 1}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;