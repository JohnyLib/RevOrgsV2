"use client";

import { motion } from "framer-motion";

export default function WhoWeAre() {
  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-secondary-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            О нас
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Профессиональная команда экспертов, специализирующаяся на результатах
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6">
              Наша миссия
            </h3>
            <p className="text-secondary-700 dark:text-secondary-300 mb-4 leading-relaxed">
              RevOrgs — это команда профессионалов, которая специализируется на 
              создании решений, приносящих измеримые бизнес-результаты. Мы не просто 
              выполняем задачи — мы анализируем, оптимизируем и обеспечиваем рост вашего бизнеса.
            </p>
            <p className="text-secondary-700 dark:text-secondary-300 mb-4 leading-relaxed">
              Наша команда объединяет экспертов в области веб-разработки, дизайна, 
              маркетинга и бизнес-стратегии. Каждый проект для нас — это возможность 
              доказать свою эффективность конкретными цифрами и результатами.
            </p>
            <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
              Мы работаем с компаниями любого масштаба: от стартапов до крупных корпораций. 
              Наша цель — стать вашим надежным партнером в достижении бизнес-целей.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "50+", label: "Завершенных проектов" },
              { value: "15+", label: "Экспертов в команде" },
              { value: "5+", label: "Лет на рынке" },
              { value: "98%", label: "Довольных клиентов" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-secondary-900 text-white p-8 border border-secondary-800 cursor-pointer"
              >
                <div className="text-4xl font-bold text-accent-500 mb-2">{stat.value}</div>
                <div className="text-secondary-300 font-semibold">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ),
              title: "Результаты",
              description: "Мы фокусируемся на измеримых результатах и ROI, а не на красивых словах.",
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ),
              title: "Профессионализм",
              description: "Работаем по четким процессам и стандартам качества на каждом этапе.",
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ),
              title: "Надежность",
              description: "Соблюдаем сроки, гарантируем качество и обеспечиваем поддержку.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 cursor-pointer"
            >
              <div className="w-16 h-16 bg-secondary-900 flex items-center justify-center mx-auto mb-4 text-white">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-secondary-900 mb-2">
                {item.title}
              </h4>
              <p className="text-secondary-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
