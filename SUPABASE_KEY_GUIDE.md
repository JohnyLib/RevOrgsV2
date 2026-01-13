# Как найти правильный Supabase Anon Key

## ❌ Это НЕ anon key:

1. **JSON объект с ключом** (JWK формат):
   ```json
   {
     "x": "PhjugRzQN0RXBQdA33e-L0i4rwKHMk4HrIH4ipMQRqE",
     "y": "m6K3X6zjK4aYlyqgaDZ3ByuZXKmKuIJGYEZaO-nq5Fo",
     ...
   }
   ```
   ❌ Это не то, что нужно!

2. **Publishable key** (`sb_publishable_...`):
   ```
   sb_publishable_195J4Ulo3ZI1R9W3wN4GLg_JYqcUaZ6
   ```
   ❌ Это не anon key!

## ✅ Правильный anon key выглядит так:

Это **очень длинная строка** (200+ символов), начинающаяся с `eyJ...`:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ0cGVvbmJpeHB4cmx2cWdwdHN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTYyMzQ1NjcsImV4cCI6MjAyNzgxMDU2N30.abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
```

## 📍 Где найти правильный anon key:

### Шаг 1: Откройте Supabase Dashboard
1. Перейдите на [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Войдите в аккаунт
3. Выберите проект **RevOrgs**

### Шаг 2: Перейдите в Settings → API
1. В левом меню нажмите **Settings** (шестеренка)
2. Выберите **API** в подменю

### Шаг 3: Найдите секцию "Project API keys"
На странице API вы увидите несколько секций:

#### ✅ Правильная секция: "Project API keys"
В этой секции найдите:
- **anon** или **anon public** или **anon key**
- Это будет **текстовое поле** с очень длинной строкой
- Строка начинается с `eyJ...`
- Обычно есть кнопка "Copy" или "Reveal" рядом с ключом

#### ❌ НЕ используйте:
- "Publishable keys" секция
- "Service role keys" секция
- Любые JSON объекты
- Ключи, начинающиеся с `sb_publishable_`

### Шаг 4: Скопируйте ключ
1. Нажмите кнопку "Copy" или "Reveal" рядом с anon key
2. Скопируйте всю строку (она очень длинная!)
3. Вставьте в `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://rtpeonbixpxrlvqgptsu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ0cGVvbmJpeHB4cmx2cWdwdHN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTYyMzQ1NjcsImV4cCI6MjAyNzgxMDU2N30.abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
```

## 🔍 Визуальные подсказки:

В Supabase Dashboard на странице Settings → API вы должны увидеть что-то вроде:

```
Project API keys
├── anon public
│   └── eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (очень длинная строка) [Copy]
└── service_role (НЕ используйте!)
    └── eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (НЕ используйте!)
```

## ⚠️ Если не можете найти:

1. Убедитесь, что вы в правильном проекте
2. Проверьте, что проект полностью создан (может занять 2-3 минуты)
3. Попробуйте обновить страницу
4. Если все еще не видите, возможно нужно создать новый проект

## ✅ После копирования:

1. Откройте файл `.env.local` в корне проекта
2. Вставьте скопированный ключ в `NEXT_PUBLIC_SUPABASE_ANON_KEY=`
3. Перезапустите dev сервер: `npm run dev`
4. Ошибка должна исчезнуть!
