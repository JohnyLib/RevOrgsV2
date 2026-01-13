"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useQuiz } from "@/components/QuizContext";

export default function Hero() {
  const { openQuiz } = useQuiz();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const metricVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-secondary-900 via-secondary-800 to-secondary-900 pt-20"
    >
      <motion.div
        className="absolute inset-0 opacity-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </motion.div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-3 mb-8">
            <motion.div
              className="w-14 h-14 bg-accent-600 flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-white font-bold text-2xl">R</span>
            </motion.div>
            <span className="text-3xl font-bold text-white tracking-tight">
              RevOrgs
            </span>
          </motion.div>
          
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
          >
            Результаты, которые
            <br />
            <motion.span
              className="text-accent-500 inline-block"
              animate={{
                textShadow: [
                  "0 0 0px rgba(255, 107, 107, 0)",
                  "0 0 20px rgba(255, 107, 107, 0.5)",
                  "0 0 0px rgba(255, 107, 107, 0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              работают на ваш бизнес
            </motion.span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-secondary-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Профессиональные решения для роста вашего бизнеса. 
            Мы не просто создаем — мы обеспечиваем измеримые результаты и ROI.
          </motion.p>
          
          {/* Key Metrics */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto"
          >
            {[
              { value: "300%", label: "Рост конверсии" },
              { value: "50+", label: "Успешных проектов" },
              { value: "98%", label: "Довольных клиентов" },
              { value: "5+", label: "Лет опыта" },
            ].map((metric, index) => (
              <motion.div
                key={index}
                variants={metricVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 cursor-pointer"
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-accent-500 mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  {metric.value}
                </motion.div>
                <div className="text-sm text-secondary-400 uppercase tracking-wide">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                onClick={openQuiz}
                className="px-10 py-4 bg-accent-600 text-white font-semibold hover:bg-accent-700 transition-all duration-200 shadow-xl hover:shadow-2xl text-lg w-full sm:w-auto"
              >
                Create Offer
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="#portfolio"
                className="px-10 py-4 bg-transparent text-white border-2 border-white/30 font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-200 text-lg block text-center"
              >
                Смотреть кейсы
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
