# Настройка Supabase Storage для загрузки изображений

## Шаг 1: Создание Storage Bucket

1. Откройте [Supabase Dashboard](https://supabase.com/dashboard)
2. Выберите ваш проект **RevOrgs**
3. В левом меню перейдите в **Storage**
4. Нажмите **"New bucket"**
5. Заполните данные:
   - **Name**: `images`
   - **Public bucket**: ✅ Включите (чтобы изображения были доступны публично)
6. Нажмите **"Create bucket"**

## Шаг 2: Настройка политик доступа (Безопасность)

### ⚠️ Важно: Правильная настройка политик безопасности

Для продакшена рекомендуется ограничить доступ только для аутентифицированных пользователей. Ниже приведены два варианта: упрощенный (для разработки) и безопасный (для продакшена).

### Где найти Policies:

1. В Supabase Dashboard перейдите в **Storage** (в левом меню)
2. Нажмите на bucket `images` (не на кнопку, а на название bucket)
3. Откройте вкладку **"Policies"** (вверху страницы bucket)
4. Если вкладки не видно, нажмите на название bucket еще раз или обновите страницу

### Вариант 1: Упрощенный (для разработки) ⚠️ НЕ для продакшена

Если вы еще не настроили Supabase Auth, используйте этот вариант временно:

#### Для чтения (все могут читать):

1. В разделе **Policies** bucket `images` нажмите **"New Policy"**
2. Выберите **"For full customization"**
3. Заполните:
   - **Policy name**: `Public read access`
   - **Allowed operation**: `SELECT`
   - **Policy definition**:
     ```sql
     bucket_id = 'images'
     ```
4. Нажмите **"Review"** и **"Save policy"**

#### Для записи (загрузка файлов):

1. Нажмите **"New Policy"** снова
2. Заполните:
   - **Policy name**: `Public upload access`
   - **Allowed operation**: `INSERT`
   - **Policy definition**:
     ```sql
     bucket_id = 'images'
     ```
3. Нажмите **"Review"** и **"Save policy"**

### Вариант 2: Безопасный (для продакшена) ✅ Рекомендуется

После настройки Supabase Auth используйте эти политики:

#### Для чтения (все могут читать):

```sql
-- Policy name: Public read access
-- Allowed operation: SELECT
-- Policy definition:
bucket_id = 'images'
```

#### Для записи (только аутентифицированные):

```sql
-- Policy name: Authenticated upload access
-- Allowed operation: INSERT
-- Policy definition:
bucket_id = 'images' AND auth.role() = 'authenticated'
```

#### Для обновления (только аутентифицированные):

```sql
-- Policy name: Authenticated update access
-- Allowed operation: UPDATE
-- Policy definition:
bucket_id = 'images' AND auth.role() = 'authenticated'
```

#### Для удаления (только аутентифицированные):

```sql
-- Policy name: Authenticated delete access
-- Allowed operation: DELETE
-- Policy definition:
bucket_id = 'images' AND auth.role() = 'authenticated'
```

### Дополнительные ограничения безопасности:

#### Ограничение типов файлов:

```sql
-- Policy для INSERT с проверкой типа файла
bucket_id = 'images' 
AND auth.role() = 'authenticated'
AND (storage.foldername(name))[1] = 'projects'
AND (storage.foldername(name))[2] ~ '\.(jpg|jpeg|png|webp|gif)$'
```

#### Ограничение размера файлов:

```sql
-- Policy для INSERT с проверкой размера (максимум 10MB)
bucket_id = 'images' 
AND auth.role() = 'authenticated'
AND octet_length(metadata->>'size')::int < 10485760
```

### Для обновления (опционально):

1. Нажмите **"New Policy"**
2. Заполните:
   - **Policy name**: `Public update access`
   - **Allowed operation**: `UPDATE`
   - **Policy definition**:
     ```sql
     bucket_id = 'images'
     ```

### Для удаления (опционально):

1. Нажмите **"New Policy"**
2. Заполните:
   - **Policy name**: `Public delete access`
   - **Allowed operation**: `DELETE`
   - **Policy definition**:
     ```sql
     bucket_id = 'images'
     ```

## Шаг 3: Проверка работы

После настройки:

1. Откройте дашборд: [http://localhost:3000/admin](http://localhost:3000/admin)
2. Попробуйте добавить новый проект или пост
3. Загрузите изображение через форму
4. Изображение должно загрузиться в Supabase Storage
5. URL изображения автоматически сохранится в базе данных

## Шаг 3: Применение безопасных политик через SQL

Для более точного контроля используйте SQL скрипт:

1. Откройте **SQL Editor** в Supabase Dashboard
2. Скопируйте и выполните SQL из файла `STORAGE_SECURITY_POLICIES.sql`
3. Или создайте политики вручную через интерфейс, используя определения из скрипта

### Что включают безопасные политики:

✅ **Валидация типов файлов** - только изображения (JPG, PNG, WebP, GIF)
✅ **Валидация размера** - от 5MB до 10MB
✅ **Валидация папок** - только `projects/` и `blog/`
✅ **Ограничение доступа** - для продакшена только аутентифицированные пользователи

## Альтернативный способ: Упрощенная настройка (для быстрого старта)

Если не можете найти Policies или хотите быстро настроить:

1. В **Storage** → выберите bucket `images`
2. Перейдите в **Settings** (вкладка рядом с Policies)
3. Включите **"Public bucket"** (это позволит всем читать файлы)
4. Для записи используйте SQL скрипт из `STORAGE_SECURITY_POLICIES.sql`

⚠️ **Внимание**: Упрощенный вариант открывает доступ всем! Для продакшена используйте безопасные политики с проверкой аутентификации.

## Структура папок в Storage

Изображения будут сохраняться в следующей структуре:

```
images/
├── projects/
│   ├── 1234567890_abc123.jpg
│   ├── 1234567891_def456.png
│   └── ...
└── blog/
    ├── 1234567892_ghi789.jpg
    ├── 1234567893_jkl012.png
    └── ...
```

## ⚠️ Безопасность для продакшена

Для продакшена рекомендуется:

1. **Использовать Supabase Auth** вместо простого пароля
2. **Ограничить политики доступа** только для аутентифицированных пользователей:
   ```sql
   -- Пример для INSERT (только для авторизованных)
   bucket_id = 'images' AND auth.role() = 'authenticated'
   ```
3. **Ограничить размер файлов** (уже реализовано в коде - максимум 5MB)
4. **Валидировать типы файлов** (уже реализовано - только изображения)
5. **Использовать CDN** для быстрой загрузки изображений

## Устранение проблем

### Ошибка: "new row violates row-level security policy"

**Решение**: 
1. Проверьте, что политики доступа настроены правильно
2. Убедитесь, что bucket является публичным (Settings → Public bucket)
3. Создайте политику с определением `true` для операций SELECT и INSERT
4. Если политики не видно, попробуйте обновить страницу или создать bucket заново

### Где найти Policies в Supabase:

Если не видите вкладку Policies:
1. Убедитесь, что вы открыли конкретный bucket (нажмите на его название)
2. Вкладки должны быть вверху: **Files**, **Policies**, **Settings**
3. Если вкладок нет, попробуйте:
   - Обновить страницу (F5)
   - Открыть bucket через URL: `https://supabase.com/dashboard/project/[your-project]/storage/buckets/images/policies`
   - Использовать SQL Editor для создания политик (см. ниже)

### Создание политик через SQL Editor:

Если не можете найти Policies через интерфейс:

1. Перейдите в **SQL Editor** в левом меню
2. Выполните следующие SQL команды:

```sql
-- Политика для чтения
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT
USING (bucket_id = 'images');

-- Политика для записи
CREATE POLICY "Public upload access" ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'images');

-- Политика для обновления
CREATE POLICY "Public update access" ON storage.objects
FOR UPDATE
USING (bucket_id = 'images');

-- Политика для удаления
CREATE POLICY "Public delete access" ON storage.objects
FOR DELETE
USING (bucket_id = 'images');
```

### Ошибка: "The resource already exists"

**Решение**: Файл с таким именем уже существует. Код автоматически генерирует уникальные имена, но если ошибка повторяется, проверьте права доступа.

### Изображения не отображаются

**Решение**: 
1. Убедитесь, что bucket помечен как **Public**
2. Проверьте политику **SELECT** для bucket
3. Проверьте URL изображения в базе данных
