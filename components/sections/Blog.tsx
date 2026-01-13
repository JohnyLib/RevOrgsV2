"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase, BlogPost } from "@/lib/supabase";

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fallback данные на случай, если Supabase не настроен
  const fallbackPosts: BlogPost[] = [
    {
      id: 1,
      title: "10 трендов веб-дизайна в 2024 году",
      excerpt:
        "Исследуем самые актуальные тренды в веб-дизайне, которые будут доминировать в этом году. От минимализма до неоморфизма.",
      author: "Мария Иванова",
      date: "15 марта 2024",
      category: "Дизайн",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      readTime: "5 мин",
    },
    {
      id: 2,
      title: "Как повысить конверсию сайта на 200%",
      excerpt:
        "Практические советы и кейсы по оптимизации конверсии. Реальные примеры из наших проектов и измеримые результаты.",
      author: "Александр Петров",
      date: "10 марта 2024",
      category: "Маркетинг",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      readTime: "7 мин",
    },
    {
      id: 3,
      title: "Руководство по выбору технологий для стартапа",
      excerpt:
        "Как выбрать правильный технологический стек для вашего стартапа. Сравнение популярных фреймворков и рекомендации.",
      author: "Михаил Соколов",
      date: "5 марта 2024",
      category: "Разработка",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      readTime: "10 мин",
    },
  ];

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3); // Показываем только последние 3 поста

      if (error) {
        console.warn("Supabase error, using fallback data:", error);
        setBlogPosts(fallbackPosts);
      } else if (data && data.length > 0) {
        setBlogPosts(data);
      } else {
        setBlogPosts(fallbackPosts);
      }
    } catch (error) {
      console.warn("Error loading posts, using fallback data:", error);
      setBlogPosts(fallbackPosts);
    } finally {
      setIsLoading(false);
    }
  };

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
    <section id="blog" className="py-24 bg-white dark:bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
            Блог и новости
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-accent-600 mx-auto mb-6"
          ></motion.div>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Полезные статьи, кейсы и новости из мира веб-разработки и дизайна
          </p>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
            Загрузка постов...
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <Link href={`/blog/${post.id}`}>
                <div className="relative h-48 overflow-hidden bg-secondary-900">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent-600 text-white text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-secondary-500 dark:text-secondary-400 mb-3">
                    <span>{post.date}</span>
                    <span>{post.readTime} чтения</span>
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3 group-hover:text-accent-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-300 mb-4 leading-relaxed text-sm">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center mr-2">
                        <span className="text-accent-600 font-semibold text-xs">
                          {post.author.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <span className="text-sm text-secondary-600 dark:text-secondary-300">{post.author}</span>
                    </div>
                    <svg
                      className="w-5 h-5 text-accent-600 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.article>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/blog"
            className="inline-block px-8 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Смотреть все статьи
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
