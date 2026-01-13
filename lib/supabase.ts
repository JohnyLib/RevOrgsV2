import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Проверка валидности ключей
const isValidKey = (key: string) => {
  // Anon key от Supabase - это JWT токен, начинающийся с eyJ...
  // Или может быть другим форматом (например, новые ключи могут начинаться с sb_)
  // Должен быть достаточно длинным (минимум 50 символов)
  if (!key || key.length < 50) return false;
  
  // Проверяем различные форматы ключей Supabase
  // Старый формат: eyJ... (JWT токен)
  // Новый формат: sb_... (может быть разной длины)
  return key.startsWith('eyJ') || key.startsWith('sb_') || key.length > 100;
};

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase credentials are missing!');
  console.warn('Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file');
  console.warn('The app will use fallback data until Supabase is configured.');
} else if (!isValidKey(supabaseAnonKey)) {
  console.error('❌ Invalid Supabase anon key!');
  console.error('Anon key should be a JWT token starting with "eyJ..." or a valid Supabase key.');
  console.error('Please check your .env.local file and get the correct key from Supabase Dashboard → Settings → API');
  console.error('Current key format looks incorrect. Make sure you copied the "anon" or "public" key, not "service_role" or "publishable" key.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

// Database types
export interface Project {
  id?: number;
  title: string;
  client: string;
  year: string;
  description: string;
  tags: string[];
  result: string;
  image: string;
  category: string;
  created_at?: string;
  updated_at?: string;
}

export interface BlogPost {
  id?: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  content?: string;
  created_at?: string;
  updated_at?: string;
}
