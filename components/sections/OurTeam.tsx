"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function OurTeam() {
  const teamMembers = [
    {
      name: "Александр Петров",
      role: "Team Lead",
      bio: "15+ лет опыта в управлении проектами и командами. Специализируется на стратегическом планировании.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      social: {
        facebook: "#",
        whatsapp: "#",
        pinterest: "#",
        twitter: "#",
      },
    },
    {
      name: "Мария Иванова",
      role: "Creative Director",
      bio: "10+ лет опыта в дизайне и брендинге. Создает визуальные решения, которые вдохновляют.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      social: {
        facebook: "#",
        whatsapp: "#",
        pinterest: "#",
        twitter: "#",
      },
    },
    {
      name: "Михаил Соколов",
      role: "Lead Developer",
      bio: "Full-stack разработчик, специализирующийся на современных технологиях и архитектуре.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      social: {
        facebook: "#",
        whatsapp: "#",
        pinterest: "#",
        twitter: "#",
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Layout - Left Panel + Three Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 min-h-[600px] shadow-2xl overflow-hidden rounded-2xl">
          {/* Left Panel - Title and Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-b from-secondary-900 via-secondary-800 to-secondary-900 p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden"
          >
            {/* Декоративный элемент */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-600/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Our
                <br />
                Team
              </h3>
              <p className="text-secondary-300 text-base md:text-lg leading-relaxed">
                Профессиональная команда экспертов, объединенная общей целью. 
                Мы работаем вместе, чтобы создавать выдающиеся результаты для наших клиентов.
              </p>
            </div>
          </motion.div>

          {/* Three Team Member Columns */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-0"
          >
            {teamMembers.map((member, index) => {
              const isGradient = index === 1; // Second column has gradient
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`${
                    isGradient
                      ? "bg-gradient-to-b from-accent-50 via-secondary-50 to-white dark:from-accent-900/20 dark:via-secondary-800 dark:to-secondary-800"
                      : "bg-white dark:bg-secondary-800"
                  } p-6 md:p-8 flex flex-col border-r border-secondary-200 dark:border-secondary-700 last:border-r-0`}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-square mb-6 rounded-lg overflow-hidden shadow-xl border-2 border-secondary-200 dark:border-secondary-700">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                    />
                  </div>

                  {/* Name */}
                  <h4 className="text-xl md:text-2xl font-bold text-secondary-900 dark:text-white mb-2">
                    {member.name}
                  </h4>

                  {/* Description */}
                  <p className="text-secondary-600 dark:text-secondary-300 text-sm md:text-base leading-relaxed mb-6 flex-grow">
                    {member.bio}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-secondary-300 dark:border-secondary-700 mb-4"></div>

                  {/* Social Media Icons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={member.social.facebook}
                      className="w-8 h-8 bg-accent-600 hover:bg-accent-700 rounded-full flex items-center justify-center transition-colors text-white"
                      aria-label={`${member.name} Facebook`}
                    >
                      <span className="text-sm font-bold">f</span>
                    </a>
                    <a
                      href={member.social.whatsapp}
                      className="w-8 h-8 bg-accent-600 hover:bg-accent-700 rounded-full flex items-center justify-center transition-colors text-white"
                      aria-label={`${member.name} WhatsApp`}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </a>
                    <a
                      href={member.social.pinterest}
                      className="w-8 h-8 bg-accent-600 hover:bg-accent-700 rounded-full flex items-center justify-center transition-colors text-white"
                      aria-label={`${member.name} Pinterest`}
                    >
                      <span className="text-sm font-bold">P</span>
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-8 h-8 bg-accent-600 hover:bg-accent-700 rounded-full flex items-center justify-center transition-colors text-white"
                      aria-label={`${member.name} Twitter`}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
