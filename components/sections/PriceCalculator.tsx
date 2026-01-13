"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

interface ServiceOption {
  id: string;
  name: string;
  priceMin: number;
  priceMax: number | null; // null означает "+"
  description: string;
}

interface Addon {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface DesignMultiplier {
  id: string;
  name: string;
  multiplier: number;
  description: string;
}

export default function PriceCalculator() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedDesign, setSelectedDesign] = useState<string>("template");
  const [selectedResponsive, setSelectedResponsive] = useState<boolean>(false);
  const [currency, setCurrency] = useState<"USD" | "EUR">("USD");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
    // Инициализация EmailJS
    if (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  const services: ServiceOption[] = [
    {
      id: "landing",
      name: "Landing Page",
      priceMin: 400,
      priceMax: 800,
      description: "Одностраничник, продающая структура, форма заявки.",
    },
    {
      id: "corporate",
      name: "Corporate Site",
      priceMin: 1200,
      priceMax: null,
      description: "Многостраничный (О нас, Услуги, Блог), CMS.",
    },
    {
      id: "ecommerce",
      name: "E-Commerce",
      priceMin: 2500,
      priceMax: null,
      description: "Магазин, корзина, оплата, каталог товаров (WooCommerce/Opencart).",
    },
    {
      id: "webapp",
      name: "Web App / Custom",
      priceMin: 5000,
      priceMax: null,
      description: "Личный кабинет, сложная логика, Dashboard (React/Node/Python).",
    },
  ];

  const designMultipliers: DesignMultiplier[] = [
    {
      id: "template",
      name: "Готовое решение / Шаблон",
      multiplier: 1.0,
      description: "Цена не меняется",
    },
    {
      id: "unique",
      name: "Уникальный дизайн",
      multiplier: 1.5,
      description: "Figma -> Верстка (На 50% дороже)",
    },
    {
      id: "premium",
      name: "Premium",
      multiplier: 2.0,
      description: "Анимации, 3D, Motion (В 2 раза дороже)",
    },
  ];

  const addons: Addon[] = [
    {
      id: "seo",
      name: "SEO Base",
      price: 300,
      description: "Базовая SEO оптимизация (meta, sitemap, speed)",
    },
    {
      id: "multilang",
      name: "Multi-language",
      price: 400,
      description: "2 и более языков (EN/RU/RO и т.д.)",
    },
    {
      id: "admin",
      name: "Admin Panel",
      price: 800,
      description: "Кастомная админка (если не WP)",
    },
    {
      id: "payment",
      name: "Payment Gateway",
      price: 250,
      description: "Подключение оплат (Stripe, PayPal, Local Bank)",
    },
    {
      id: "content",
      name: "Content Fill",
      price: 200,
      description: "Наполнение контентом (до 20 страниц/товаров)",
    },
  ];

  const currencyRates = {
    USD: 1,
    EUR: 0.92, // Примерный курс
  };

  const getPriceInCurrency = (priceUSD: number): number => {
    if (currency === "USD") return priceUSD;
    return Math.round(priceUSD * currencyRates.EUR);
  };

  const getResponsivePrice = (): number => {
    if (!selectedResponsive) return 0;
    return currency === "USD" ? 300 : 280;
  };

  const calculateTotal = () => {
    if (!selectedService) return { min: 0, max: 0 };

    const service = services.find((s) => s.id === selectedService);
    if (!service) return { min: 0, max: 0 };

    const designMultiplier = designMultipliers.find((d) => d.id === selectedDesign);
    const multiplier = designMultiplier?.multiplier || 1.0;

    let baseMin = getPriceInCurrency(service.priceMin) * multiplier;
    let baseMax = service.priceMax
      ? getPriceInCurrency(service.priceMax) * multiplier
      : null;

    // Добавляем дополнения
    let addonsTotal = 0;
    selectedAddons.forEach((addonId) => {
      const addon = addons.find((a) => a.id === addonId);
      if (addon) {
        addonsTotal += getPriceInCurrency(addon.price);
      }
    });

    // Добавляем адаптив
    const responsivePrice = getResponsivePrice();
    addonsTotal += responsivePrice;

    const totalMin = Math.round(baseMin + addonsTotal);
    const totalMax = baseMax ? Math.round(baseMax + addonsTotal) : null;

    return { min: totalMin, max: totalMax };
  };

  const formatPrice = (price: number) => {
    const symbol = currency === "USD" ? "$" : "\u20AC"; // € as Unicode
    // Используем явную локаль для единообразного форматирования на сервере и клиенте
    return `${symbol}${price.toLocaleString('en-US')}`;
  };

  const handleSubmit = async () => {
    if (!selectedService) return;

    setIsSubmitting(true);

    try {
      const service = services.find((s) => s.id === selectedService);
      const design = designMultipliers.find((d) => d.id === selectedDesign);
      const selectedAddonsList = selectedAddons.map((id) => {
        const addon = addons.find((a) => a.id === id);
        return addon ? addon.name : id;
      });

      const { min, max } = calculateTotal();
      const totalPrice = max ? `${formatPrice(min)} - ${formatPrice(max)}` : `${formatPrice(min)}+`;

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      if (!serviceId || !templateId) {
        throw new Error("EmailJS не настроен");
      }

      await emailjs.send(serviceId, templateId, {
        from_name: "Клиент (Калькулятор)",
        from_email: "calculator@revorgs.com",
        subject: `Новая заявка из калькулятора стоимости`,
        message: `
Тип проекта: ${service?.name || "Не выбран"}
Описание: ${service?.description || ""}

Дизайн: ${design?.name || "Не выбран"} (x${design?.multiplier || 1})
Адаптив: ${selectedResponsive ? "Сложная адаптация (+" + formatPrice(getResponsivePrice()) + ")" : "Mobile First (включено)"}

Дополнительные опции:
${selectedAddonsList.length > 0 ? selectedAddonsList.map(a => `- ${a}`).join("\n") : "Нет"}

Валюта: ${currency}
Итоговая стоимость: ${totalPrice}
        `,
        to_name: "RevOrgs Team",
      });

      setShowSuccessPopup(true);
      setTimeout(() => {
        setShowSuccessPopup(false);
        // Сброс формы
        setSelectedService(null);
        setSelectedAddons([]);
        setSelectedDesign("template");
        setSelectedResponsive(false);
      }, 3000);
    } catch (error) {
      console.error("Ошибка отправки:", error);
      alert("Произошла ошибка при отправке. Пожалуйста, попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const { min, max } = calculateTotal();

  return (
    <section id="calculator" className="py-24 bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-900 dark:to-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            Калькулятор стоимости
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Рассчитайте примерную стоимость вашего проекта
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Selection */}
          <div className="lg:col-span-2 space-y-8">
            {/* Currency Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                Валюта
              </h3>
              <div className="flex gap-4">
                {[
                  { value: "USD", label: "USD ($)" },
                  { value: "EUR", label: "EUR (\u20AC)" },
                ].map((option) => (
                  <motion.button
                    key={option.value}
                    onClick={() => setCurrency(option.value as "USD" | "EUR")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-3 border-2 rounded-lg transition-all font-semibold ${
                      currency === option.value
                        ? "border-accent-600 bg-accent-600 text-white shadow-lg"
                        : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Service Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                Тип проекта
              </h3>
              <div className="space-y-3">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      selectedService === service.id
                        ? "border-accent-600 bg-accent-50 dark:bg-accent-900/30 shadow-md"
                        : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                          {service.name}
                        </h4>
                        <p className="text-sm text-secondary-600 dark:text-secondary-300">
                          {service.description}
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ml-3 ${
                          selectedService === service.id
                            ? "border-accent-600 bg-accent-600"
                            : "border-secondary-300 dark:border-secondary-600"
                        }`}
                      >
                        {selectedService === service.id && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="text-accent-600 font-bold">
                      {service.priceMax
                        ? `${formatPrice(getPriceInCurrency(service.priceMin))} - ${formatPrice(getPriceInCurrency(service.priceMax))}`
                        : `${formatPrice(getPriceInCurrency(service.priceMin))}+`}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Design Multiplier */}
            {selectedService && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  Уровень дизайна
                </h3>
                <div className="space-y-3">
                  {designMultipliers.map((design) => (
                    <motion.button
                      key={design.id}
                      onClick={() => setSelectedDesign(design.id)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                        selectedDesign === design.id
                          ? "border-accent-600 bg-accent-50 dark:bg-accent-900/30 shadow-md"
                          : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                                selectedDesign === design.id
                                  ? "border-accent-600 bg-accent-600"
                                  : "border-secondary-300 dark:border-secondary-600"
                              }`}
                            >
                              {selectedDesign === design.id && (
                                <svg
                                  className="w-3 h-3 text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={3}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              )}
                            </div>
                            <h4 className="font-semibold text-secondary-900 dark:text-white">
                              {design.name}
                            </h4>
                          </div>
                          <p className="text-sm text-secondary-600 dark:text-secondary-300 ml-8">
                            {design.description}
                          </p>
                        </div>
                        <div className="text-accent-600 font-bold ml-4">
                          x{design.multiplier}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Responsive Option */}
            {selectedService && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  Адаптив
                </h3>
                <div className="space-y-3">
                  <motion.button
                    onClick={() => setSelectedResponsive(false)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      !selectedResponsive
                        ? "border-accent-600 bg-accent-50 dark:bg-accent-900/30 shadow-md"
                        : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                            !selectedResponsive
                              ? "border-accent-600 bg-accent-600"
                              : "border-secondary-300 dark:border-secondary-600"
                          }`}
                        >
                          {!selectedResponsive && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="font-semibold text-secondary-900 dark:text-white">
                          Mobile First (включено в базу)
                        </span>
                      </div>
                      <span className="text-accent-600 font-bold">x1.0</span>
                    </div>
                  </motion.button>
                  <motion.button
                    onClick={() => setSelectedResponsive(true)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      selectedResponsive
                        ? "border-accent-600 bg-accent-50 dark:bg-accent-900/30 shadow-md"
                        : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                            selectedResponsive
                              ? "border-accent-600 bg-accent-600"
                              : "border-secondary-300 dark:border-secondary-600"
                          }`}
                        >
                          {selectedResponsive && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="font-semibold text-secondary-900 dark:text-white">
                          Сложная адаптация под планшеты и 4K
                        </span>
                      </div>
                      <span className="text-accent-600 font-bold">
                        +{formatPrice(getResponsivePrice())}
                      </span>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Addons */}
            {selectedService && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  Дополнительные опции
                </h3>
                <div className="space-y-3">
                  {addons.map((addon) => (
                    <motion.button
                      key={addon.id}
                      onClick={() => {
                        setSelectedAddons((prev) =>
                          prev.includes(addon.id)
                            ? prev.filter((id) => id !== addon.id)
                            : [...prev, addon.id]
                        );
                      }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`w-full p-4 border-2 rounded-lg text-left transition-all flex items-center justify-between ${
                        selectedAddons.includes(addon.id)
                          ? "border-accent-600 bg-accent-50 dark:bg-accent-900/30 shadow-md"
                          : "border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600 bg-white dark:bg-secondary-800"
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                              selectedAddons.includes(addon.id)
                                ? "border-accent-600 bg-accent-600"
                                : "border-secondary-300 dark:border-secondary-600"
                            }`}
                          >
                            {selectedAddons.includes(addon.id) && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={3}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                          <h4 className="font-semibold text-secondary-900 dark:text-white">
                            {addon.name}
                          </h4>
                        </div>
                        <p className="text-sm text-secondary-600 dark:text-secondary-300 ml-8">
                          {addon.description}
                        </p>
                      </div>
                      <div className="text-accent-600 font-bold ml-4">
                        +{formatPrice(getPriceInCurrency(addon.price))}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-24 h-fit"
          >
            <div className="bg-white dark:bg-secondary-800 border-2 border-secondary-200 dark:border-secondary-700 rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
                Итоговая стоимость
              </h3>

              {!selectedService ? (
                <p className="text-secondary-500 dark:text-secondary-400 text-center py-8">
                  Выберите тип проекта для расчета
                </p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm border-b border-secondary-100 dark:border-secondary-700 pb-2">
                      <span className="text-secondary-700 dark:text-secondary-300">
                        {services.find((s) => s.id === selectedService)?.name}
                      </span>
                      <span className="font-semibold text-secondary-900 dark:text-white">
                        {(() => {
                          const service = services.find((s) => s.id === selectedService);
                          if (!service) return "";
                          const design = designMultipliers.find((d) => d.id === selectedDesign);
                          const multiplier = design?.multiplier || 1.0;
                          const baseMin = getPriceInCurrency(service.priceMin) * multiplier;
                          const baseMax = service.priceMax
                            ? getPriceInCurrency(service.priceMax) * multiplier
                            : null;
                          return baseMax
                            ? `${formatPrice(Math.round(baseMin))} - ${formatPrice(Math.round(baseMax))}`
                            : `${formatPrice(Math.round(baseMin))}+`;
                        })()}
                      </span>
                    </div>

                    {selectedDesign !== "template" && (
                      <div className="flex justify-between text-sm border-b border-secondary-100 dark:border-secondary-700 pb-2">
                        <span className="text-secondary-700 dark:text-secondary-300">
                          {designMultipliers.find((d) => d.id === selectedDesign)?.name}
                        </span>
                        <span className="font-semibold text-accent-600">
                          x{designMultipliers.find((d) => d.id === selectedDesign)?.multiplier}
                        </span>
                      </div>
                    )}

                    {selectedResponsive && (
                      <div className="flex justify-between text-sm border-b border-secondary-100 dark:border-secondary-700 pb-2">
                        <span className="text-secondary-700 dark:text-secondary-300">
                          Сложная адаптация
                        </span>
                        <span className="font-semibold text-secondary-900 dark:text-white">
                          +{formatPrice(getResponsivePrice())}
                        </span>
                      </div>
                    )}

                    {selectedAddons.map((addonId) => {
                      const addon = addons.find((a) => a.id === addonId);
                      return addon ? (
                        <div
                          key={addonId}
                          className="flex justify-between text-sm border-b border-secondary-100 dark:border-secondary-700 pb-2"
                        >
                          <span className="text-secondary-700 dark:text-secondary-300">
                            {addon.name}
                          </span>
                          <span className="font-semibold text-secondary-900 dark:text-white">
                            +{formatPrice(getPriceInCurrency(addon.price))}
                          </span>
                        </div>
                      ) : null;
                    })}
                  </div>

                  <div className="border-t-2 border-secondary-200 dark:border-secondary-700 pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-secondary-900 dark:text-white">
                        Итого:
                      </span>
                      <span className="text-3xl font-bold text-accent-600">
                        {max ? `${formatPrice(min)} - ${formatPrice(max)}` : `${formatPrice(min)}+`}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-2">
                      * Окончательная стоимость может отличаться после обсуждения деталей проекта
                    </p>
                  </div>

                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-4 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Отправка..." : "Отправить заявку"}
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowSuccessPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-secondary-800 rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <svg
                  className="w-12 h-12 text-green-600 dark:text-green-400"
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
              <h3 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4 text-center">
                Ваша информация сохранена
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300 text-center mb-6">
                Ожидайте, мы свяжемся с вами в ближайшее время
              </p>
              <motion.button
                onClick={() => setShowSuccessPopup(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
              >
                Закрыть
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
