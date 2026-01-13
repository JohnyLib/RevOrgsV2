# Настройка Supabase для RevOrgs

## Шаг 1: Создание проекта в Supabase

1. Перейдите на [https://supabase.com](https://supabase.com)
2. Создайте аккаунт или войдите
3. Нажмите "New Project"
4. Заполните данные проекта:
   - Name: RevOrgs
   - Database Password: (сохраните пароль!) - Misterio2099@@
   - Region: выберите ближайший регион
5. Нажмите "Create new project" и дождитесь создания (2-3 минуты)

## Шаг 2: Получение ключей API

1. В проекте перейдите в **Settings** → **API**
2. Скопируйте:
   - **Project URL** (это будет `NEXT_PUBLIC_SUPABASE_URL`) - это должен быть URL вида `https://xxxxx.supabase.co`
   - **anon public** key (это будет `NEXT_PUBLIC_SUPABASE_ANON_KEY`) - это длинный ключ, начинающийся с `eyJ...`
   
   ⚠️ **КРИТИЧЕСКИ ВАЖНО:** 
   - Project URL - это именно URL (адрес), например: `https://rtpeonbixpxrlvqgptsu.supabase.co`
   - **НЕ используйте `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`** - это неправильное имя переменной!
   - **НЕ используйте `sb_publishable_...` ключи** - это не anon key!
   - anon public key - это JWT токен (очень длинная строка, начинается с `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - НЕ используйте `service_role` key или `secret` key в клиентском коде!
   
   📝 **Где найти правильный anon key:**
   - В Supabase Dashboard: Settings → API
   - Найдите секцию "Project API keys"
   - Найдите поле с названием **"anon"** или **"anon public"** или **"anon key"**
   - Это будет очень длинный ключ (обычно 200+ символов), начинающийся с `eyJ...`
   - **НЕ используйте ключи из секции "Publishable keys"** - они не подходят!
   
   🔍 **Как отличить правильный ключ:**
   - ✅ Правильный anon key: начинается с `eyJ...` и очень длинный (200+ символов)
   - ❌ Неправильный: `sb_publishable_...` (это publishable key, не anon key)
   - ❌ Неправильный: `sb_secret_...` (это secret key, не для клиента)

## Шаг 3: Создание таблиц в базе данных

1. Перейдите в **SQL Editor** в левом меню
2. Выполните следующий SQL код для создания таблиц:

### Таблица Projects

```sql
-- Создание таблицы projects
CREATE TABLE IF NOT EXISTS projects (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  year TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  result TEXT NOT NULL,
  image TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Включение Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Политика для чтения (все могут читать)
CREATE POLICY "Projects are viewable by everyone" ON projects
  FOR SELECT USING (true);

-- Политика для вставки (только аутентифицированные пользователи)
-- Для начала разрешим всем (в продакшене используйте Supabase Auth)
CREATE POLICY "Anyone can insert projects" ON projects
  FOR INSERT WITH CHECK (true);

-- Политика для обновления
CREATE POLICY "Anyone can update projects" ON projects
  FOR UPDATE USING (true);

-- Политика для удаления
CREATE POLICY "Anyone can delete projects" ON projects
  FOR DELETE USING (true);
```

### Таблица Blog Posts

```sql
-- Создание таблицы blog_posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  author TEXT NOT NULL,
  date TEXT NOT NULL,
  category TEXT NOT NULL,
  image TEXT NOT NULL,
  readTime TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Включение Row Level Security (RLS)
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Политика для чтения (все могут читать)
CREATE POLICY "Blog posts are viewable by everyone" ON blog_posts
  FOR SELECT USING (true);

-- Политика для вставки
CREATE POLICY "Anyone can insert blog posts" ON blog_posts
  FOR INSERT WITH CHECK (true);

-- Политика для обновления
CREATE POLICY "Anyone can update blog posts" ON blog_posts
  FOR UPDATE USING (true);

-- Политика для удаления
CREATE POLICY "Anyone can delete blog posts" ON blog_posts
  FOR DELETE USING (true);
```

## Шаг 4: Настройка переменных окружения

1. Создайте или обновите файл `.env.local` в корне проекта:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# Admin Dashboard Password
NEXT_PUBLIC_ADMIN_PASSWORD=your_secure_password_here

# EmailJS Configuration (если еще не настроено)
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
```

2. Замените `your_project_url_here` и `your_anon_key_here` на значения из шага 2
3. Установите безопасный пароль для админ-панели

## Шаг 5: Перезапуск dev сервера

```bash
npm run dev
```

## Доступ к Admin Dashboard

1. Откройте [http://localhost:3000/admin](http://localhost:3000/admin)
2. Введите пароль, который вы установили в `NEXT_PUBLIC_ADMIN_PASSWORD`
3. Теперь вы можете добавлять и редактировать проекты и посты блога

## Безопасность (для продакшена)

⚠️ **Важно для продакшена:**

1. Используйте Supabase Auth вместо простого пароля
2. Настройте правильные RLS политики с проверкой аутентификации
3. Используйте Service Role Key только на сервере (никогда не в клиентском коде)
4. Ограничьте доступ к админ-панели по IP или используйте middleware

## Шаг 6: Настройка Supabase Storage для загрузки изображений

Для загрузки изображений через дашборд необходимо настроить Storage bucket:

1. В Supabase Dashboard перейдите в **Storage** в левом меню
2. Нажмите **"New bucket"**
3. Создайте bucket с именем `images`
4. Настройте политики доступа:

### Политика для чтения (все могут читать):

```sql
-- В Storage → Policies → images bucket → New Policy
-- Policy name: "Public read access"
-- Allowed operation: SELECT
-- Policy definition:
bucket_id = 'images'
```

### Политика для записи (для загрузки):

```sql
-- Policy name: "Public upload access"
-- Allowed operation: INSERT
-- Policy definition:
bucket_id = 'images'
```

Или используйте упрощенный вариант (для разработки):

1. В Storage → `images` bucket → Settings
2. Сделайте bucket **Public** (включите "Public bucket")
3. Это позволит всем читать файлы, но для записи все равно нужна политика

⚠️ **Для продакшена:** Настройте правильные RLS политики с проверкой аутентификации!

## Обновление Portfolio и Blog секций

После настройки Supabase, обновите компоненты `Portfolio.tsx` и `Blog.tsx` для загрузки данных из базы данных вместо статических данных.
