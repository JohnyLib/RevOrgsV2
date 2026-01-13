"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase, Project } from "@/lib/supabase";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [portfolioItems, setPortfolioItems] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ["all", "Web Development", "Branding", "Mobile App", "Web Design", "Dashboard", "Marketing"];

  // Fallback данные на случай, если Supabase не настроен
  const fallbackItems: Project[] = [
    {
      title: "Веб-сайт для TechCorp",
      client: "TechCorp",
      year: "2024",
      description:
        "Редизайн корпоративного сайта с фокусом на конверсию и пользовательский опыт.",
      tags: ["React", "Next.js", "Tailwind CSS"],
      result: "Конверсия выросла на 224%",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      category: "Web Development",
    },
    {
      title: "Брендинг для StyleCo",
      client: "StyleCo",
      year: "2024",
      description:
        "Полная реконструкция бренда: логотип, фирменный стиль, стратегия позиционирования.",
      tags: ["Branding", "Logo Design", "Visual Identity"],
      result: "Онлайн-продажи выросли в 3.2 раза",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      category: "Branding",
    },
    {
      title: "Мобильное приложение HealthPlus",
      client: "HealthPlus",
      year: "2023",
      description:
        "Разработка мобильного приложения для управления записями с автоматизацией процессов.",
      tags: ["Mobile App", "UI/UX", "Healthcare"],
      result: "Записей стало в 4 раза больше",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      category: "Mobile App",
    },
    {
      title: "Сайт ресторана Gourmet Bistro",
      client: "Gourmet Bistro",
      year: "2023",
      description:
        "Создание элегантного сайта с системой онлайн-бронирования и интеграцией меню.",
      tags: ["Web Design", "WordPress", "E-commerce"],
      result: "Бронирований выросло на 180%",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      category: "Web Design",
    },
    {
      title: "SaaS Dashboard для CloudSync",
      client: "CloudSync",
      year: "2024",
      description:
        "Разработка комплексной панели управления с аналитикой в реальном времени.",
      tags: ["Dashboard", "React", "Data Visualization"],
      result: "Вовлеченность пользователей +150%",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      category: "Dashboard",
    },
    {
      title: "Маркетинговая кампания GreenEarth",
      client: "GreenEarth",
      year: "2023",
      description:
        "Комплексная цифровая маркетинговая кампания для повышения осведомленности и привлечения доноров.",
      tags: ["Marketing", "Social Media", "Campaign"],
      result: "Пожертвования выросли на 250%",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&h=600&fit=crop",
      category: "Marketing",
    },
  ];

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("Supabase error, using fallback data:", error);
        setPortfolioItems(fallbackItems);
      } else if (data && data.length > 0) {
        setPortfolioItems(data);
      } else {
        setPortfolioItems(fallbackItems);
      }
    } catch (error) {
      console.warn("Error loading projects, using fallback data:", error);
      setPortfolioItems(fallbackItems);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredItems = selectedCategory === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            Портфолио
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Реальные проекты с измеримыми результатами для наших клиентов
          </p>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
            Загрузка проектов...
          </div>
        ) : (
          <>
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-accent-600 text-white shadow-lg"
                  : "bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-700"
              }`}
            >
              {category === "all" ? "Все" : category}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => {
              const originalIndex = portfolioItems.findIndex(p => p.id === item.id);
              return (
              <motion.div
                key={item.id || `project-${index}`}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover={{ scale: 1.03, y: -10 }}
                onClick={() => {
                  setSelectedProject(originalIndex >= 0 ? originalIndex : null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(originalIndex >= 0 ? originalIndex : null);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Открыть детали проекта ${item.title}`}
                className="bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:border-accent-500 hover:shadow-xl transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 dark:focus:ring-offset-secondary-800"
              >
              <div className="relative h-64 overflow-hidden bg-secondary-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQADAD8AktJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-xs uppercase tracking-wide">{item.client}</span>
                    <span className="text-white/70 text-xs">{item.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <div className="inline-block px-3 py-1 bg-accent-600 text-white text-xs font-semibold">
                    {item.result}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-secondary-700 dark:text-secondary-300 mb-4 leading-relaxed text-sm">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
          </>
        )}

        {/* Modal */}
        <AnimatePresence>
          {selectedProject !== null && portfolioItems[selectedProject] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-secondary-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="relative h-96 w-full">
                  <Image
                    src={portfolioItems[selectedProject].image}
                    alt={portfolioItems[selectedProject].title}
                    fill
                    className="object-cover rounded-t-2xl"
                    sizes="100vw"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setSelectedProject(null);
                      }
                    }}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-secondary-700/90 hover:bg-white dark:hover:bg-secondary-700 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500"
                    aria-label="Закрыть модальное окно"
                  >
                    <svg className="w-6 h-6 text-secondary-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-sm text-secondary-500 dark:text-secondary-400 uppercase tracking-wide">
                        {portfolioItems[selectedProject].client}
                      </span>
                      <h3 id="modal-title" className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">
                        {portfolioItems[selectedProject].title}
                      </h3>
                    </div>
                    <span className="px-4 py-2 bg-accent-600 text-white text-sm font-semibold rounded-full">
                      {portfolioItems[selectedProject].result}
                    </span>
                  </div>
                  <p className="text-secondary-700 dark:text-secondary-300 mb-6 leading-relaxed">
                    {portfolioItems[selectedProject].description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {portfolioItems[selectedProject].tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-4 py-2 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 text-sm font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-secondary-200 dark:border-secondary-700">
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">
                      Год: {portfolioItems[selectedProject].year}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
