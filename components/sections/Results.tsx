"use client";

import { motion } from "framer-motion";

export default function Results() {
  const results = [
    {
      metric: "300%",
      label: "Рост конверсии",
      description: "Средний рост конверсии после внедрения наших решений",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      metric: "250%",
      label: "ROI за 6 месяцев",
      description: "Средняя окупаемость инвестиций в наши проекты",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      metric: "45%",
      label: "Снижение затрат",
      description: "Оптимизация процессов и снижение операционных расходов",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      metric: "2.5x",
      label: "Рост продаж",
      description: "Увеличение объема продаж после внедрения наших решений",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
  ];

  const caseStudies = [
    {
      company: "TechCorp",
      industry: "E-commerce",
      challenge: "Низкая конверсия сайта",
      solution: "Редизайн и оптимизация UX",
      result: "Конверсия выросла с 2.1% до 6.8% за 3 месяца",
      metric: "+224%",
    },
    {
      company: "StyleCo",
      industry: "Fashion Retail",
      challenge: "Слабое присутствие в интернете",
      solution: "Комплексный брендинг и маркетинг",
      result: "Онлайн-продажи выросли в 3.2 раза за полгода",
      metric: "+320%",
    },
    {
      company: "HealthPlus",
      industry: "Healthcare",
      challenge: "Неэффективная система записи",
      solution: "Мобильное приложение и автоматизация",
      result: "Записей стало в 4 раза больше, время ожидания сократилось на 60%",
      metric: "+400%",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="results" className="py-24 bg-white dark:bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            Измеримые результаты
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Мы не обещаем — мы гарантируем результаты, подтвержденные цифрами
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {results.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 p-8 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <div className="text-accent-600 mb-4">{item.icon}</div>
              <div className="text-5xl font-bold text-secondary-900 dark:text-white mb-2">
                {item.metric}
              </div>
              <div className="text-lg font-semibold text-secondary-800 dark:text-secondary-200 mb-2">
                {item.label}
              </div>
              <div className="text-sm text-secondary-600 dark:text-secondary-300 leading-relaxed">
                {item.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Case Studies */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-secondary-900 dark:text-white mb-12 text-center"
          >
            Реальные кейсы наших клиентов
          </motion.h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-secondary-900 text-white p-8 md:p-12 rounded-lg border-l-4 border-accent-600 cursor-pointer"
              >
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  <div>
                    <div className="text-accent-500 font-semibold text-sm uppercase tracking-wide mb-2">
                      {study.industry}
                    </div>
                    <h4 className="text-2xl font-bold mb-2">{study.company}</h4>
                    <div className="text-secondary-300 text-sm">
                      <div className="mb-1">
                        <span className="font-semibold">Задача:</span> {study.challenge}
                      </div>
                      <div>
                        <span className="font-semibold">Решение:</span> {study.solution}
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-4xl font-bold text-accent-500 mb-2">
                          {study.metric}
                        </div>
                        <div className="text-secondary-300">{study.result}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
