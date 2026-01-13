-- ============================================
-- Безопасные политики для Supabase Storage
-- ============================================
-- 
-- ВАЖНО: Эти политики требуют настройки Supabase Auth
-- Для использования сначала настройте аутентификацию пользователей
--
-- Инструкция:
-- 1. Откройте Supabase Dashboard → SQL Editor
-- 2. Выполните эти команды по очереди
-- 3. Или используйте интерфейс Storage → Policies для создания политик вручную
-- ============================================

-- Удаление старых политик (если есть)
DROP POLICY IF EXISTS "Public read access" ON storage.objects;
DROP POLICY IF EXISTS "Public upload access" ON storage.objects;
DROP POLICY IF EXISTS "Public update access" ON storage.objects;
DROP POLICY IF EXISTS "Public delete access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated read access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated upload access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated update access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated delete access" ON storage.objects;

-- ============================================
-- ВАРИАНТ 1: Публичный доступ (только для разработки)
-- ⚠️ НЕ используйте в продакшене!
-- ============================================

-- Политика для чтения (все могут читать)
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT
USING (bucket_id = 'images');

-- Политика для записи (все могут загружать) - НЕБЕЗОПАСНО!
CREATE POLICY "Public upload access" ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'images'
  AND (storage.foldername(name))[1] IN ('projects', 'blog')
  AND (storage.foldername(name))[2] ~ '\.(jpg|jpeg|png|webp|gif)$'
  AND octet_length(metadata->>'size')::int >= 5242880  -- минимум 5MB
  AND octet_length(metadata->>'size')::int <= 10485760 -- максимум 10MB
);

-- Политика для обновления
CREATE POLICY "Public update access" ON storage.objects
FOR UPDATE
USING (bucket_id = 'images')
WITH CHECK (bucket_id = 'images');

-- Политика для удаления
CREATE POLICY "Public delete access" ON storage.objects
FOR DELETE
USING (bucket_id = 'images');

-- ============================================
-- ВАРИАНТ 2: Безопасный доступ (для продакшена)
-- ✅ Используйте этот вариант после настройки Auth
-- ============================================

-- Раскомментируйте эти политики и закомментируйте Вариант 1:

/*
-- Политика для чтения (все могут читать)
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT
USING (bucket_id = 'images');

-- Политика для записи (только аутентифицированные)
CREATE POLICY "Authenticated upload access" ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'images'
  AND auth.role() = 'authenticated'
  AND (storage.foldername(name))[1] IN ('projects', 'blog')
  AND (storage.foldername(name))[2] ~ '\.(jpg|jpeg|png|webp|gif)$'
  AND octet_length(metadata->>'size')::int >= 5242880  -- минимум 5MB
  AND octet_length(metadata->>'size')::int <= 10485760 -- максимум 10MB
);

-- Политика для обновления (только аутентифицированные)
CREATE POLICY "Authenticated update access" ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'images'
  AND auth.role() = 'authenticated'
)
WITH CHECK (
  bucket_id = 'images'
  AND auth.role() = 'authenticated'
);

-- Политика для удаления (только аутентифицированные)
CREATE POLICY "Authenticated delete access" ON storage.objects
FOR DELETE
USING (
  bucket_id = 'images'
  AND auth.role() = 'authenticated'
);
*/

-- ============================================
-- Дополнительные ограничения (опционально)
-- ============================================

-- Ограничение по папкам (только projects и blog)
-- Уже включено в политики выше через (storage.foldername(name))[1] IN ('projects', 'blog')

-- Ограничение типов файлов (только изображения)
-- Уже включено через регулярное выражение: ~ '\.(jpg|jpeg|png|webp|gif)$'

-- Ограничение размера файлов (5MB - 10MB)
-- Уже включено через octet_length проверки

-- ============================================
-- Проверка политик
-- ============================================

-- Проверить все политики для bucket 'images':
SELECT * FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage'
AND policyname LIKE '%images%' OR policyname LIKE '%upload%' OR policyname LIKE '%read%';
