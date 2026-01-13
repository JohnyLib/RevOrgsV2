# 🚀 Инструкции по деплою RevOrgs V2

## 📋 Подготовка к деплою

### 1. Проверка перед деплоем

- ✅ Убедитесь, что все переменные окружения настроены
- ✅ Проверьте, что `.env.local` добавлен в `.gitignore`
- ✅ Убедитесь, что проект собирается без ошибок: `npm run build`

## 🔵 Деплой на Vercel

### Шаг 1: Создание репозитория на GitHub

1. Перейдите на [github.com](https://github.com) и войдите в аккаунт
2. Нажмите кнопку **"New"** или **"+"** → **"New repository"**
3. Заполните форму:
   - **Repository name**: `revorgs-v2` (или любое другое имя)
   - **Description**: "RevOrgs V2 - Modern freelance group website"
   - **Visibility**: Public или Private (на ваше усмотрение)
   - **НЕ** добавляйте README, .gitignore или лицензию (они уже есть)
4. Нажмите **"Create repository"**

### Шаг 2: Подключение локального репозитория к GitHub

Выполните следующие команды в терминале (замените `yourusername` на ваш GitHub username):

```bash
# Добавьте remote репозиторий
git remote add origin https://github.com/yourusername/revorgs-v2.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Отправьте код на GitHub
git push -u origin main
```

Если у вас еще нет настроенного Git на компьютере, выполните:
```bash
git config --global user.name "Ваше Имя"
git config --global user.email "your.email@example.com"
```

### Шаг 3: Создание проекта на Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub (нажмите **"Continue with GitHub"**)
3. Нажмите **"Add New..."** → **"Project"**
4. Импортируйте репозиторий `revorgs-v2`
5. Vercel автоматически определит настройки:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (автоматически)
   - **Output Directory**: `.next` (автоматически)
6. Нажмите **"Deploy"**

### Шаг 4: Настройка переменных окружения в Vercel

После первого деплоя:

1. Перейдите в **Settings** → **Environment Variables**
2. Добавьте следующие переменные (для Production, Preview и Development):

```
NEXT_PUBLIC_SUPABASE_URL
=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_ANON_KEY
=your_supabase_anon_key

NEXT_PUBLIC_ADMIN_PASSWORD
=your_secure_admin_password

NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
=your_emailjs_public_key

NEXT_PUBLIC_EMAILJS_SERVICE_ID
=your_emailjs_service_id

NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
=your_emailjs_template_id

NEXT_PUBLIC_EMAILJS_THANK_YOU_TEMPLATE_ID
=your_emailjs_thank_you_template_id (опционально)
```

3. После добавления всех переменных, перейдите в **Deployments** и нажмите **"Redeploy"** на последнем деплое

### Шаг 5: Проверка деплоя

1. После деплоя вы получите URL вида: `https://revorgs-v2.vercel.app`
2. Проверьте работу сайта:
   - Главная страница загружается
   - Формы работают
   - Admin Dashboard доступен по `/admin`
   - Изображения загружаются

## 🔄 Автоматический деплой

Vercel автоматически задеплоит проект при каждом push в ветку `main`:
- Каждый коммит создает новый деплой
- Pull Requests создают Preview деплои
- Production деплой обновляется только при merge в `main`

## 🌐 Настройка кастомного домена (опционально)

1. В Vercel перейдите в **Settings** → **Domains**
2. Добавьте ваш домен (например, `revorgs.com`)
3. Следуйте инструкциям для настройки DNS записей
4. Vercel автоматически настроит SSL сертификат

## 📝 Полезные команды Git

```bash
# Проверить статус
git status

# Добавить изменения
git add .

# Создать коммит
git commit -m "Описание изменений"

# Отправить на GitHub
git push

# Создать новую ветку
git checkout -b feature/new-feature

# Переключиться на main
git checkout main

# Обновить код с GitHub
git pull
```

## ⚠️ Важные замечания

1. **Никогда не коммитьте `.env.local`** - он уже в `.gitignore`
2. **Все переменные окружения должны быть в Vercel** - не храните их в коде
3. **Проверяйте деплой после изменений** - особенно после обновления зависимостей
4. **Используйте Preview деплои** - для тестирования перед merge в main

## 🐛 Решение проблем

### Ошибка сборки на Vercel

1. Проверьте логи деплоя в Vercel Dashboard
2. Убедитесь, что все переменные окружения добавлены
3. Проверьте, что проект собирается локально: `npm run build`

### Переменные окружения не работают

1. Убедитесь, что переменные добавлены для всех окружений (Production, Preview, Development)
2. Передеплойте проект после добавления переменных
3. Проверьте, что имена переменных начинаются с `NEXT_PUBLIC_` для клиентских переменных

### Изображения не загружаются

1. Проверьте настройки Supabase Storage
2. Убедитесь, что bucket `images` публичный
3. Проверьте политики доступа в Supabase

## 📞 Поддержка

Если возникли проблемы:
1. Проверьте документацию Vercel: [vercel.com/docs](https://vercel.com/docs)
2. Проверьте документацию Next.js: [nextjs.org/docs](https://nextjs.org/docs)
3. Проверьте логи в Vercel Dashboard → Deployments → [ваш деплой] → Logs
