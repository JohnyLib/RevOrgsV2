# RevOrgs - Freelance Group Website

Современный, SEO-оптимизированный и полностью адаптивный веб-сайт для группы фрилансеров RevOrgs, построенный на Next.js 14.

## ✨ Особенности

- ✅ **SEO Оптимизирован** - Полная мета-информация, Open Graph, Twitter Cards, robots.txt, sitemap, структурированные данные Schema.org
- ✅ **Полностью Адаптивный** - Мобильный-first дизайн, работает на всех устройствах
- ✅ **Современный UI/UX** - Красивый, чистый интерфейс с плавными анимациями
- ✅ **TypeScript** - Типобезопасный код
- ✅ **Tailwind CSS** - Utility-first CSS фреймворк для быстрой стилизации
- ✅ **Next.js 14** - Последняя версия Next.js с App Router
- ✅ **Framer Motion** - Профессиональные анимации
- ✅ **EmailJS Интеграция** - Рабочая форма контакта
- ✅ **Валидация форм** - Валидация в реальном времени
- ✅ **Accessibility** - ARIA атрибуты, навигация с клавиатуры
- ✅ **Интерактивные элементы** - Фильтры портфолио, модальные окна, активная навигация
- ✅ **Темная тема** - Переключатель светлой/темной темы с сохранением в localStorage
- ✅ **Квиз-форма** - Пошаговая форма с выбором валюты и диапазоном бюджета
- ✅ **Калькулятор стоимости** - Интерактивный калькулятор с выбором услуг и дополнений

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+ установлен
- npm или yarn менеджер пакетов

### Установка

1. Установите зависимости:
```bash
npm install
```

2. Настройте EmailJS (опционально):
   - Создайте аккаунт на [EmailJS](https://www.emailjs.com/)
   - Создайте `.env.local` файл на основе `.env.example`
   - Добавьте ваши ключи EmailJS

3. Запустите dev сервер:
```bash
npm run dev
```

4. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшена

```bash
npm run build
npm start
```

## 📁 Структура проекта

```
├── app/
│   ├── layout.tsx       # Корневой layout с метаданными
│   ├── page.tsx         # Главная страница
│   ├── globals.css      # Глобальные стили
│   ├── robots.ts        # Robots.txt
│   ├── sitemap.ts       # Sitemap
│   └── structured-data.ts # Schema.org данные
├── components/
│   ├── Navbar.tsx       # Навигационный компонент
│   ├── Footer.tsx       # Футер
│   ├── ScrollToTop.tsx  # Кнопка "Наверх"
│   ├── ScrollProgress.tsx # Индикатор прогресса скролла
│   └── sections/        # Секции страницы
│       ├── Hero.tsx
│       ├── Results.tsx
│       ├── WhoWeAre.tsx
│       ├── Services.tsx
│       ├── Portfolio.tsx
│       ├── Testimonials.tsx
│       ├── OurTeam.tsx
│       └── Contact.tsx
├── public/              # Статические ресурсы
└── package.json         # Зависимости
```

## 🎨 Секции сайта

- **Hero** - Привлекающая внимание главная секция
- **Results** - Измеримые результаты и кейсы
- **О нас** - История компании и ценности
- **Услуги** - Комплексные предложения услуг
- **Портфолио** - Проекты с фильтрами и модальными окнами
- **Отзывы** - Отзывы клиентов
- **Команда** - Профессиональная команда
- **Калькулятор** - Интерактивный калькулятор стоимости услуг
- **Блог** - Статьи и новости
- **FAQ** - Часто задаваемые вопросы с аккордеоном
- **Контакты** - Интерактивный квиз-форма с валидацией

## 🔧 Настройка EmailJS

1. Зарегистрируйтесь на [EmailJS](https://www.emailjs.com/)
2. Создайте сервис и шаблон
3. Создайте файл `.env.local`:
```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
```

## 🎯 Улучшения

### Высокий приоритет ✅
- ✅ Подключение формы контакта к бэкенду (EmailJS)
- ✅ Валидация форм с отображением ошибок
- ✅ Кнопка "Наверх" с плавной прокруткой
- ✅ Активное состояние в навигации при скролле
- ✅ Lazy loading для всех изображений

### Средний приоритет ✅
- ✅ Фильтры в портфолио по категориям
- ✅ Модальные окна для детального просмотра проектов
- ✅ Индикатор прогресса скролла вверху страницы
- ✅ Структурированные данные Schema.org для SEO
- ✅ Улучшение accessibility (ARIA, keyboard navigation)

### Низкий приоритет ✅
- ✅ Темная/светлая тема с переключателем
- ✅ Секция блога/новостей
- ✅ FAQ секция с аккордеоном
- ✅ Калькулятор стоимости услуг

## 🗄️ Настройка Supabase

Для работы Admin Dashboard и динамической загрузки проектов и блога:

1. Создайте проект на [Supabase](https://supabase.com)
2. Выполните SQL скрипты из `SUPABASE_SETUP.md` для создания таблиц
3. Добавьте переменные окружения в `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_ADMIN_PASSWORD=your_admin_password
```
4. Откройте `/admin` для управления контентом

Подробные инструкции в файле `SUPABASE_SETUP.md`.

## 🚀 Деплой

### Деплой на Vercel

1. **Подключите репозиторий к GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/revorgs-v2.git
   git push -u origin main
   ```

2. **Создайте проект на Vercel:**
   - Перейдите на [vercel.com](https://vercel.com)
   - Нажмите "New Project"
   - Импортируйте ваш GitHub репозиторий
   - Vercel автоматически определит настройки Next.js

3. **Настройте переменные окружения в Vercel:**
   - Перейдите в Settings → Environment Variables
   - Добавьте следующие переменные:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     NEXT_PUBLIC_ADMIN_PASSWORD=your_admin_password
     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
     NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
     NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
     NEXT_PUBLIC_EMAILJS_THANK_YOU_TEMPLATE_ID=your_thank_you_template_id (опционально)
     ```

4. **Деплой:**
   - Vercel автоматически задеплоит проект после каждого push в main ветку
   - Вы получите URL вида: `https://your-project.vercel.app`

### Деплой на GitHub Pages (альтернатива)

Для деплоя на GitHub Pages используйте [next-export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports) или GitHub Actions.

## 📝 Лицензия

© 2024 RevOrgs. Все права защищены.
