"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Как долго занимает разработка проекта?",
      answer: "Сроки разработки зависят от сложности и объема проекта. Простые веб-сайты могут быть готовы за 2-4 недели, а более сложные проекты с интеграциями и кастомными функциями могут занять 2-6 месяцев. Мы всегда обсуждаем сроки на этапе планирования и придерживаемся согласованного графика.",
    },
    {
      question: "Какие способы оплаты вы принимаете?",
      answer: "Мы принимаем различные способы оплаты: банковские переводы, карты, криптовалюту и другие удобные для вас варианты. Оплата обычно делится на этапы: предоплата при начале работы, промежуточные платежи по этапам и финальный платеж при сдаче проекта.",
    },
    {
      question: "Предоставляете ли вы гарантию на выполненные работы?",
      answer: "Да, мы предоставляем гарантию на все выполненные работы. Обычно гарантийный период составляет 3-6 месяцев, в течение которого мы бесплатно исправляем любые технические ошибки и баги, возникшие по нашей вине. Также мы предоставляем поддержку и консультации после завершения проекта.",
    },
    {
      question: "Можно ли внести изменения в проект после его завершения?",
      answer: "Конечно! Мы понимаем, что требования могут меняться. После завершения проекта мы можем внести изменения и дополнения. Стоимость таких изменений зависит от их объема и сложности. Мы всегда обсуждаем это заранее и предоставляем оценку стоимости.",
    },
    {
      question: "Работаете ли вы с клиентами из других стран?",
      answer: "Да, мы работаем с клиентами по всему миру удаленно. У нас есть опыт работы с международными проектами, и мы свободно общаемся на нескольких языках. Мы используем современные инструменты для коммуникации и управления проектами, что делает сотрудничество комфортным независимо от вашего местоположения.",
    },
    {
      question: "Как происходит процесс работы над проектом?",
      answer: "Наш процесс включает несколько этапов: 1) Обсуждение требований и анализ задач, 2) Составление технического задания и оценка, 3) Дизайн и согласование, 4) Разработка с промежуточными демо, 5) Тестирование и доработка, 6) Запуск и передача проекта. На каждом этапе мы поддерживаем постоянную связь с клиентом и учитываем его пожелания.",
    },
    {
      question: "Можете ли вы помочь с продвижением проекта после запуска?",
      answer: "Да, помимо разработки мы также предоставляем услуги по маркетингу и продвижению. Мы можем помочь с SEO-оптимизацией, настройкой рекламных кампаний, контент-маркетингом и другими способами привлечения клиентов. Это может быть как отдельный проект, так и комплексное решение.",
    },
    {
      question: "Какие технологии и инструменты вы используете?",
      answer: "Мы работаем с современным стеком технологий: React, Next.js, TypeScript для фронтенда; Node.js, Python для бэкенда; различные базы данных; облачные сервисы. Мы также используем современные инструменты для дизайна, управления проектами и коммуникации. Выбор технологий всегда зависит от требований конкретного проекта.",
    },
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-secondary-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            Часто задаваемые вопросы
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Ответы на популярные вопросы о нашей работе и услугах
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden bg-white dark:bg-secondary-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 dark:focus:ring-offset-secondary-800 rounded-lg"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-semibold text-secondary-900 dark:text-white pr-8">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <svg
                    className="w-6 h-6 text-accent-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0">
                      <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-secondary-600 dark:text-secondary-300 mb-4">
            Не нашли ответ на свой вопрос?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Связаться с нами
          </a>
        </motion.div>
      </div>
    </section>
  );
}
