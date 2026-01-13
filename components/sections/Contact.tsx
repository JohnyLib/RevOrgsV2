"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useEffect } from "react";
import { useQuiz } from "@/components/QuizContext";

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  budgetCurrency?: string;
  budgetFrom?: string;
  budgetTo?: string;
  timeline?: string;
  message?: string;
}

interface QuizStep {
  id: number;
  question: string;
  field: keyof FormErrors;
  type: "text" | "email" | "select" | "radio" | "textarea" | "budget";
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}

const currencies = [
  { value: "RUB", label: "₽ RUB", symbol: "₽" },
  { value: "USD", label: "$ USD", symbol: "$" },
  { value: "EUR", label: "€ EUR", symbol: "€" },
  { value: "GBP", label: "£ GBP", symbol: "£" },
];

export default function Contact() {
  const { isQuizOpen, openQuiz, closeQuiz } = useQuiz();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budgetCurrency: "RUB",
    budgetFrom: "",
    budgetTo: "",
    timeline: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const quizSteps: QuizStep[] = [
    {
      id: 1,
      question: "Как вас зовут?",
      field: "name",
      type: "text",
      placeholder: "Введите ваше имя",
      required: true,
    },
    {
      id: 2,
      question: "Ваш email адрес?",
      field: "email",
      type: "email",
      placeholder: "your.email@example.com",
      required: true,
    },
    {
      id: 3,
      question: "Какой тип проекта вас интересует?",
      field: "projectType",
      type: "radio",
      options: [
        { value: "web-development", label: "Веб-разработка" },
        { value: "design", label: "Дизайн" },
        { value: "branding", label: "Брендинг" },
        { value: "marketing", label: "Маркетинг" },
        { value: "other", label: "Другое" },
      ],
      required: true,
    },
    {
      id: 4,
      question: "Какой у вас бюджет?",
      field: "budgetCurrency",
      type: "budget",
      required: true,
    },
    {
      id: 5,
      question: "Какие сроки реализации проекта?",
      field: "timeline",
      type: "radio",
      options: [
        { value: "asap", label: "Как можно скорее" },
        { value: "1-month", label: "В течение месяца" },
        { value: "2-3-months", label: "2-3 месяца" },
        { value: "3-6-months", label: "3-6 месяцев" },
        { value: "flexible", label: "Гибкие сроки" },
      ],
      required: true,
    },
    {
      id: 6,
      question: "Расскажите подробнее о вашем проекте",
      field: "message",
      type: "textarea",
      placeholder: "Опишите ваши цели, требования и ожидания...",
      required: true,
    },
  ];

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isQuizOpen) {
        handleCloseQuiz();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isQuizOpen]);

  useEffect(() => {
    if (isQuizOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isQuizOpen]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateStep = (step: QuizStep): boolean => {
    let error: string | undefined;

    if (step.type === "budget") {
      if (!formData.budgetFrom?.trim() || !formData.budgetTo?.trim()) {
        error = "Пожалуйста, укажите диапазон бюджета";
        setErrors({ ...errors, budgetFrom: error, budgetTo: error });
        return false;
      }
      const from = parseFloat(formData.budgetFrom);
      const to = parseFloat(formData.budgetTo);
      if (isNaN(from) || isNaN(to)) {
        error = "Пожалуйста, введите корректные числа";
        setErrors({ ...errors, budgetFrom: error, budgetTo: error });
        return false;
      }
      if (from >= to) {
        error = "Максимальная сумма должна быть больше минимальной";
        setErrors({ ...errors, budgetTo: error });
        return false;
      }
      setErrors({ ...errors, budgetFrom: undefined, budgetTo: undefined });
      return true;
    }

    const value = formData[step.field];
    if (step.required && !value?.trim()) {
      error = "Это поле обязательно для заполнения";
    } else if (step.field === "email" && value && !validateEmail(value)) {
      error = "Введите корректный email адрес";
    } else if (step.field === "name" && value && value.trim().length < 2) {
      error = "Имя должно содержать минимум 2 символа";
    } else if (step.field === "message" && value && value.trim().length < 10) {
      error = "Сообщение должно содержать минимум 10 символов";
    }

    if (error) {
      setErrors({ ...errors, [step.field]: error });
      return false;
    }

    setErrors({ ...errors, [step.field]: undefined });
    return true;
  };

  const handleNext = () => {
    const currentStepData = quizSteps[currentStep];
    if (validateStep(currentStepData)) {
      if (currentStep < quizSteps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleRadioChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });

    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleCloseQuiz = () => {
    closeQuiz();
    setTimeout(() => {
      setCurrentStep(0);
      setFormData({
        name: "",
        email: "",
        projectType: "",
        budgetCurrency: "RUB",
        budgetFrom: "",
        budgetTo: "",
        timeline: "",
        message: "",
      });
      setErrors({});
      setSubmitStatus("idle");
    }, 300);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      if (!serviceId || !templateId) {
        throw new Error("EmailJS не настроен. Проверьте переменные окружения.");
      }

      const selectedCurrency = currencies.find(c => c.value === formData.budgetCurrency);
      const budgetText = `${formData.budgetFrom} - ${formData.budgetTo} ${selectedCurrency?.symbol || formData.budgetCurrency}`;

      await emailjs.send(serviceId, templateId, {
        from_name: formData.name,
        from_email: formData.email,
        subject: `Новая заявка: ${formData.projectType || "Проект"}`,
        message: `
Тип проекта: ${formData.projectType}
Бюджет: ${budgetText}
Сроки: ${formData.timeline}

Сообщение:
${formData.message}
        `,
        to_name: "RevOrgs Team",
      });

      const thankYouTemplateId = process.env.NEXT_PUBLIC_EMAILJS_THANK_YOU_TEMPLATE_ID || templateId;
      
      try {
        await emailjs.send(serviceId, thankYouTemplateId, {
          to_name: formData.name,
          to_email: formData.email,
          from_name: "RevOrgs Team",
          subject: "Спасибо за обращение!",
          message: `
Здравствуйте, ${formData.name}!

Спасибо за интерес к нашим услугам! Мы получили вашу заявку и свяжемся с вами в ближайшее время.

Детали вашей заявки:
- Тип проекта: ${formData.projectType}
- Бюджет: ${budgetText}
- Сроки: ${formData.timeline}

Мы внимательно изучим ваши требования и подготовим индивидуальное предложение.

С уважением,
Команда RevOrgs
          `,
        });
      } catch (thankYouError) {
        console.log("Благодарственное письмо не отправлено (шаблон не настроен)");
      }

      setSubmitStatus("success");
      
      setTimeout(() => {
        handleCloseQuiz();
      }, 3000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("error");
      
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / quizSteps.length) * 100;
  const currentStepData = quizSteps[currentStep];
  const selectedCurrency = currencies.find(c => c.value === formData.budgetCurrency);

  return (
    <section id="contact" className="py-24 bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Начните работу с нами
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto mb-8">
            Обсудим ваш проект и покажем, как мы можем помочь достичь ваших бизнес-целей
          </p>
          
          <motion.button
            onClick={openQuiz}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-accent-600 text-white font-semibold text-lg rounded-lg shadow-lg hover:bg-accent-700 transition-all duration-200 hover:shadow-xl"
          >
            Get in Touch
          </motion.button>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Контактная информация
            </h3>
            <p className="text-secondary-300 mb-8 leading-relaxed">
              Мы всегда готовы обсудить новые проекты и возможности сотрудничества. 
              Свяжитесь с нами любым удобным способом или заполните квиз — мы ответим в ближайшее время.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent-600 flex items-center justify-center flex-shrink-0 rounded-lg">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <a
                    href="mailto:hello@revorgs.com"
                    className="text-accent-400 hover:text-accent-300 transition-colors"
                  >
                    hello@revorgs.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent-600 flex items-center justify-center flex-shrink-0 rounded-lg">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Телефон</h4>
                  <a
                    href="tel:+15551234567"
                    className="text-accent-400 hover:text-accent-300 transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 rounded-lg p-8 backdrop-blur-sm border border-white/20"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Почему стоит выбрать нас?
            </h3>
            <ul className="space-y-4 text-secondary-200">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-accent-400 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Профессиональная команда с многолетним опытом</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-accent-400 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Индивидуальный подход к каждому проекту</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-accent-400 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Гарантированные результаты и измеримые показатели</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Quiz Popup Modal */}
      <AnimatePresence>
        {isQuizOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseQuiz}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-accent-600 to-accent-700 px-8 py-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">
                    Расскажите о вашем проекте
                  </h2>
                  <button
                    onClick={handleCloseQuiz}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                    aria-label="Закрыть"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                  {submitStatus === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <svg
                          className="w-12 h-12 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </motion.div>
                      <h3 className="text-3xl font-bold text-secondary-900 mb-4">
                        Спасибо за обращение!
                      </h3>
                      <p className="text-secondary-600 mb-2">
                        Мы получили вашу заявку и отправили подтверждение на ваш email.
                      </p>
                      <p className="text-secondary-600">
                        Наша команда свяжется с вами в ближайшее время.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-8">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-secondary-700">
                            Шаг {currentStep + 1} из {quizSteps.length}
                          </span>
                          <span className="text-sm text-secondary-500">
                            {Math.round(progress)}%
                          </span>
                        </div>
                        <div className="w-full bg-secondary-200 rounded-full h-2">
                          <motion.div
                            className="bg-accent-600 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentStep}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                            {currentStepData.question}
                          </h3>

                          <div className="space-y-4">
                            {currentStepData.type === "budget" ? (
                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-semibold text-secondary-900 mb-2">
                                    Валюта
                                  </label>
                                  <select
                                    name="budgetCurrency"
                                    value={formData.budgetCurrency}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all text-secondary-900 bg-white"
                                  >
                                    {currencies.map((currency) => (
                                      <option key={currency.value} value={currency.value}>
                                        {currency.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="block text-sm font-semibold text-secondary-900 mb-2">
                                      От
                                    </label>
                                    <div className="relative">
                                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-500">
                                        {selectedCurrency?.symbol}
                                      </span>
                                      <input
                                        type="number"
                                        name="budgetFrom"
                                        value={formData.budgetFrom}
                                        onChange={handleChange}
                                        placeholder="0"
                                        min="0"
                                        step="0.01"
                                        className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all text-secondary-900 placeholder:text-secondary-400 ${
                                          errors.budgetFrom
                                            ? "border-accent-600 bg-accent-50"
                                            : "border-secondary-300 bg-white"
                                        }`}
                                      />
                                    </div>
                                    {errors.budgetFrom && (
                                      <p className="mt-1 text-sm text-accent-600" role="alert">
                                        {errors.budgetFrom}
                                      </p>
                                    )}
                                  </div>
                                  <div>
                                    <label className="block text-sm font-semibold text-secondary-900 mb-2">
                                      До
                                    </label>
                                    <div className="relative">
                                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-500">
                                        {selectedCurrency?.symbol}
                                      </span>
                                      <input
                                        type="number"
                                        name="budgetTo"
                                        value={formData.budgetTo}
                                        onChange={handleChange}
                                        placeholder="0"
                                        min="0"
                                        step="0.01"
                                        className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all text-secondary-900 placeholder:text-secondary-400 ${
                                          errors.budgetTo
                                            ? "border-accent-600 bg-accent-50"
                                            : "border-secondary-300 bg-white"
                                        }`}
                                      />
                                    </div>
                                    {errors.budgetTo && (
                                      <p className="mt-1 text-sm text-accent-600" role="alert">
                                        {errors.budgetTo}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ) : currentStepData.type === "text" || currentStepData.type === "email" ? (
                              <input
                                type={currentStepData.type}
                                name={currentStepData.field}
                                value={formData[currentStepData.field]}
                                onChange={handleChange}
                                placeholder={currentStepData.placeholder}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all text-secondary-900 placeholder:text-secondary-400 ${
                                  errors[currentStepData.field]
                                    ? "border-accent-600 bg-accent-50"
                                    : "border-secondary-300 bg-white"
                                }`}
                              />
                            ) : currentStepData.type === "textarea" ? (
                              <textarea
                                name={currentStepData.field}
                                value={formData[currentStepData.field]}
                                onChange={handleChange}
                                placeholder={currentStepData.placeholder}
                                rows={6}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all resize-none text-secondary-900 placeholder:text-secondary-400 ${
                                  errors[currentStepData.field]
                                    ? "border-accent-600 bg-accent-50"
                                    : "border-secondary-300 bg-white"
                                }`}
                              />
                            ) : currentStepData.type === "radio" && currentStepData.options ? (
                              <div className="space-y-3">
                                {currentStepData.options.map((option) => (
                                  <label
                                    key={option.value}
                                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                      formData[currentStepData.field] === option.value
                                        ? "border-accent-600 bg-accent-50"
                                        : "border-secondary-200 hover:border-secondary-300 bg-white"
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={currentStepData.field}
                                      value={option.value}
                                      checked={formData[currentStepData.field] === option.value}
                                      onChange={() => handleRadioChange(currentStepData.field, option.value)}
                                      className="w-5 h-5 text-accent-600 focus:ring-accent-500"
                                    />
                                    <span className="ml-3 text-secondary-900 font-medium">
                                      {option.label}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            ) : null}

                            {errors[currentStepData.field] && currentStepData.type !== "budget" && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-accent-600"
                                role="alert"
                              >
                                {errors[currentStepData.field]}
                              </motion.p>
                            )}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </>
                  )}
                </div>

                {submitStatus !== "success" && (
                  <div className="border-t border-secondary-200 px-8 py-6 bg-secondary-50">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={currentStep === 0}
                        className="px-6 py-3 text-secondary-700 font-semibold hover:text-secondary-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        ← Назад
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={isSubmitting}
                        className="px-8 py-3 bg-accent-600 text-white font-semibold hover:bg-accent-700 disabled:bg-accent-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl rounded-lg flex items-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <svg
                              className="animate-spin h-5 w-5 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Отправка...
                          </>
                        ) : currentStep === quizSteps.length - 1 ? (
                          "Отправить"
                        ) : (
                          "Далее →"
                        )}
                      </button>
                    </div>

                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <p className="text-red-800 text-sm font-medium">
                          ✗ Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
