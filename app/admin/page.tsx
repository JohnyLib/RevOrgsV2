"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, Project, BlogPost } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"projects" | "blog">("projects");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // Admin password (в продакшене используйте Supabase Auth)
  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";

  useEffect(() => {
    const authStatus = sessionStorage.getItem("admin_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_authenticated", "true");
      setError("");
      toast.success("Успешный вход!");
    } else {
      setError("Неверный пароль");
      toast.error("Неверный пароль");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_authenticated");
    toast.success("Вы вышли из системы");
    router.push("/");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-900 dark:to-secondary-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-secondary-800 rounded-2xl shadow-xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6 text-center">
            Admin Dashboard
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Пароль
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                placeholder="Введите пароль"
                required
              />
            </div>
            {error && (
              <p className="text-accent-600 text-sm">{error}</p>
            )}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
            >
              Войти
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-900 dark:to-secondary-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400 mt-2">
              Управление проектами и блогом
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600 transition-colors"
          >
            Выйти
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-secondary-200 dark:border-secondary-700">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
              activeTab === "projects"
                ? "border-accent-600 text-accent-600"
                : "border-transparent text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white"
            }`}
          >
            Проекты
          </button>
          <button
            onClick={() => setActiveTab("blog")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
              activeTab === "blog"
                ? "border-accent-600 text-accent-600"
                : "border-transparent text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white"
            }`}
          >
            Блог
          </button>
        </div>

        {/* Content */}
        {activeTab === "projects" && <ProjectsManager />}
        {activeTab === "blog" && <BlogManager />}
      </div>
    </div>
  );
}

function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<Omit<Project, "id" | "created_at" | "updated_at">>({
    title: "",
    client: "",
    year: new Date().getFullYear().toString(),
    description: "",
    tags: [],
    result: "",
    image: "",
    category: "Web Development",
  });
  const [tagInput, setTagInput] = useState("");

  // Функция загрузки изображения в Supabase Storage с улучшенной валидацией
  const uploadImage = async (file: File, folder: string = "projects"): Promise<string | null> => {
    try {
      setUploadingImage(true);
      
      // Валидация типа файла на клиенте
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Неподдерживаемый тип файла. Разрешены: JPG, PNG, WebP, GIF');
        return null;
      }

      // Валидация размера файла (минимум 5MB, максимум 10MB)
      const minSize = 5 * 1024 * 1024; // 5MB
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size < minSize) {
        toast.error(`Размер файла должен быть не менее ${(minSize / 1024 / 1024).toFixed(0)}MB`);
        return null;
      }
      if (file.size > maxSize) {
        toast.error(`Размер файла не должен превышать ${(maxSize / 1024 / 1024).toFixed(0)}MB`);
        return null;
      }

      // Валидация расширения файла
      const fileExt = file.name.split('.').pop()?.toLowerCase();
      const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
      if (!fileExt || !allowedExtensions.includes(fileExt)) {
        toast.error('Неподдерживаемое расширение файла. Разрешены: .jpg, .jpeg, .png, .webp, .gif');
        return null;
      }

      // Генерируем безопасное имя файла
      const sanitizedFileName = file.name
        .replace(/[^a-zA-Z0-9.-]/g, '_')
        .toLowerCase();
      const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}_${sanitizedFileName}`;
      
      // Загружаем файл с метаданными
      const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
          metadata: {
            originalName: file.name,
            size: file.size.toString(),
            uploadedAt: new Date().toISOString(),
            folder: folder,
          }
        });

      if (error) {
        // Обработка специфичных ошибок
        if (error.message.includes('new row violates row-level security policy')) {
          toast.error('Ошибка доступа. Проверьте политики безопасности Storage.');
        } else if (error.message.includes('The resource already exists')) {
          toast.error('Файл с таким именем уже существует. Попробуйте еще раз.');
        } else {
          throw error;
        }
        return null;
      }

      // Получаем публичный URL
      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      toast.success('Изображение успешно загружено!');
      return publicUrl;
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast.error(`Ошибка загрузки изображения: ${error.message || 'Неизвестная ошибка'}`);
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Проверка типа файла
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Неподдерживаемый тип файла. Разрешены: JPG, PNG, WebP, GIF');
      return;
    }

    // Проверка размера (мин 5MB, макс 10MB)
    const minSize = 5 * 1024 * 1024; // 5MB
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size < minSize) {
      toast.error(`Размер файла должен быть не менее ${(minSize / 1024 / 1024).toFixed(0)}MB`);
      return;
    }
    if (file.size > maxSize) {
      toast.error(`Размер файла не должен превышать ${(maxSize / 1024 / 1024).toFixed(0)}MB`);
      return;
    }

    // Проверка расширения файла
    const fileExt = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
    if (!fileExt || !allowedExtensions.includes(fileExt)) {
      toast.error('Неподдерживаемое расширение файла. Разрешены: .jpg, .jpeg, .png, .webp, .gif');
      return;
    }

    setImageFile(file);
    
    // Показываем предпросмотр
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData({ ...formData, image: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProjects(projects);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredProjects(
        projects.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.client.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      );
    }
  }, [searchQuery, projects]);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProjects(data || []);
      setFilteredProjects(data || []);
    } catch (error: any) {
      console.error("Error loading projects:", error);
      toast.error("Ошибка загрузки проектов");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProject) {
        const { error } = await supabase
          .from("projects")
          .update(formData)
          .eq("id", editingProject.id);

        if (error) throw error;
        toast.success("Проект обновлен!");
      } else {
        const { error } = await supabase.from("projects").insert([formData]);

        if (error) throw error;
        toast.success("Проект добавлен!");
      }

      setShowForm(false);
      setEditingProject(null);
      resetForm();
      loadProjects();
    } catch (error: any) {
      console.error("Error saving project:", error);
      toast.error(`Ошибка: ${error.message}`);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
      toast.success("Проект удален!");
      setDeleteConfirm(null);
      loadProjects();
    } catch (error: any) {
      console.error("Error deleting project:", error);
      toast.error(`Ошибка: ${error.message}`);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      client: project.client,
      year: project.year,
      description: project.description,
      tags: project.tags,
      result: project.result,
      image: project.image,
      category: project.category,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      client: "",
      year: new Date().getFullYear().toString(),
      description: "",
      tags: [],
      result: "",
      image: "",
      category: "Web Development",
    });
    setTagInput("");
    setImageFile(null);
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent-600"></div>
        <p className="mt-4 text-secondary-600 dark:text-secondary-400">Загрузка...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">Всего проектов</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">{projects.length}</p>
        </div>
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">Категорий</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">
            {new Set(projects.map((p) => p.category)).size}
          </p>
        </div>
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">За этот год</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">
            {projects.filter((p) => p.year === new Date().getFullYear().toString()).length}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Управление проектами
        </h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingProject(null);
            resetForm();
          }}
          className="px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
        >
          + Добавить проект
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск проектов..."
          className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
        />
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6 mb-6"
        >
          <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
            {editingProject ? "Редактировать проект" : "Новый проект"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Название проекта *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Клиент *
                </label>
                <input
                  type="text"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Год *
                </label>
                <input
                  type="text"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Категория *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Branding">Branding</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Web Design">Web Design</option>
                  <option value="Dashboard">Dashboard</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Описание *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Результат *
              </label>
              <input
                type="text"
                value={formData.result}
                onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                placeholder="Например: Конверсия выросла на 224%"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Изображение *
              </label>
              <div className="space-y-3">
                {/* Загрузка файла */}
                <div>
                    <label className="block text-xs text-secondary-600 dark:text-secondary-400 mb-1">
                      Загрузить изображение (JPG, PNG, WebP, GIF - от 5MB до 10MB)
                    </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={uploadingImage}
                    className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-accent-600 file:text-white hover:file:bg-accent-700 cursor-pointer disabled:opacity-50"
                  />
                  {uploadingImage && (
                    <p className="text-sm text-accent-600 mt-2">Загрузка изображения...</p>
                  )}
                </div>
                
                {/* Или ввести URL */}
                <div>
                  <label className="block text-xs text-secondary-600 dark:text-secondary-400 mb-1">
                    Или введите URL изображения
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => {
                      setFormData({ ...formData, image: e.target.value });
                      setImageFile(null);
                    }}
                    className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                {/* Предпросмотр */}
                {formData.image && (
                  <div className="mt-2">
                    <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">Предпросмотр:</p>
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg border border-secondary-300 dark:border-secondary-700"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Теги
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  placeholder="Добавить тег и нажать Enter"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600"
                >
                  Добавить
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 rounded-full text-sm flex items-center gap-2"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-accent-900 dark:hover:text-accent-100"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
              >
                {editingProject ? "Обновить" : "Добавить"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProject(null);
                  resetForm();
                }}
                className="px-6 py-3 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white font-semibold rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600 transition-all duration-200"
              >
                Отмена
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg overflow-hidden"
          >
            <div className="relative h-48 bg-secondary-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-secondary-900 dark:text-white mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-300 mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="px-4 py-2 bg-accent-600 text-white text-sm font-semibold rounded-lg hover:bg-accent-700 transition-colors"
                >
                  Редактировать
                </button>
                <button
                  onClick={() => setDeleteConfirm(project.id!)}
                  className="px-4 py-2 bg-accent-600/10 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 text-sm font-semibold rounded-lg hover:bg-accent-600/20 dark:hover:bg-accent-900/50 transition-colors"
                >
                  Удалить
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && !isLoading && (
        <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
          {searchQuery ? "Проекты не найдены по запросу" : "Проекты не найдены. Добавьте первый проект!"}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-secondary-800 rounded-xl shadow-xl p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
                Подтверждение удаления
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                Вы уверены, что хотите удалить этот проект? Это действие нельзя отменить.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-4 py-2 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-colors"
                >
                  Удалить
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white font-semibold rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<Omit<BlogPost, "id" | "created_at" | "updated_at">>({
    title: "",
    excerpt: "",
    author: "",
    date: new Date().toISOString().split("T")[0],
    category: "Дизайн",
    image: "",
    readTime: "5 мин",
    content: "",
  });

  // Функция загрузки изображения в Supabase Storage с улучшенной валидацией
  const uploadImage = async (file: File, folder: string = "blog"): Promise<string | null> => {
    try {
      setUploadingImage(true);
      
      // Валидация типа файла на клиенте
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Неподдерживаемый тип файла. Разрешены: JPG, PNG, WebP, GIF');
        return null;
      }

      // Валидация размера файла (минимум 5MB, максимум 10MB)
      const minSize = 5 * 1024 * 1024; // 5MB
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size < minSize) {
        toast.error(`Размер файла должен быть не менее ${(minSize / 1024 / 1024).toFixed(0)}MB`);
        return null;
      }
      if (file.size > maxSize) {
        toast.error(`Размер файла не должен превышать ${(maxSize / 1024 / 1024).toFixed(0)}MB`);
        return null;
      }

      // Валидация расширения файла
      const fileExt = file.name.split('.').pop()?.toLowerCase();
      const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
      if (!fileExt || !allowedExtensions.includes(fileExt)) {
        toast.error('Неподдерживаемое расширение файла. Разрешены: .jpg, .jpeg, .png, .webp, .gif');
        return null;
      }

      // Генерируем безопасное имя файла
      const sanitizedFileName = file.name
        .replace(/[^a-zA-Z0-9.-]/g, '_')
        .toLowerCase();
      const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}_${sanitizedFileName}`;
      
      // Загружаем файл с метаданными
      const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
          metadata: {
            originalName: file.name,
            size: file.size.toString(),
            uploadedAt: new Date().toISOString(),
            folder: folder,
          }
        });

      if (error) {
        // Обработка специфичных ошибок
        if (error.message.includes('new row violates row-level security policy')) {
          toast.error('Ошибка доступа. Проверьте политики безопасности Storage.');
        } else if (error.message.includes('The resource already exists')) {
          toast.error('Файл с таким именем уже существует. Попробуйте еще раз.');
        } else {
          throw error;
        }
        return null;
      }

      // Получаем публичный URL
      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      toast.success('Изображение успешно загружено!');
      return publicUrl;
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast.error(`Ошибка загрузки изображения: ${error.message || 'Неизвестная ошибка'}`);
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Проверка типа файла
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Неподдерживаемый тип файла. Разрешены: JPG, PNG, WebP, GIF');
      return;
    }

    // Проверка размера (мин 5MB, макс 10MB)
    const minSize = 5 * 1024 * 1024; // 5MB
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size < minSize) {
      toast.error(`Размер файла должен быть не менее ${(minSize / 1024 / 1024).toFixed(0)}MB`);
      return;
    }
    if (file.size > maxSize) {
      toast.error(`Размер файла не должен превышать ${(maxSize / 1024 / 1024).toFixed(0)}MB`);
      return;
    }

    // Проверка расширения файла
    const fileExt = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
    if (!fileExt || !allowedExtensions.includes(fileExt)) {
      toast.error('Неподдерживаемое расширение файла. Разрешены: .jpg, .jpeg, .png, .webp, .gif');
      return;
    }

    setImageFile(file);
    
    // Показываем предпросмотр
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData({ ...formData, image: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredPosts(posts);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredPosts(
        posts.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.excerpt.toLowerCase().includes(query) ||
            p.author.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, posts]);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPosts(data || []);
      setFilteredPosts(data || []);
    } catch (error: any) {
      console.error("Error loading posts:", error);
      toast.error("Ошибка загрузки постов");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let imageUrl = formData.image;

      // Если выбрано новое изображение, загружаем его
      if (imageFile) {
        const uploadedUrl = await uploadImage(imageFile, "blog");
        if (!uploadedUrl) {
          toast.error("Не удалось загрузить изображение");
          return;
        }
        imageUrl = uploadedUrl;
      }

      const dataToSave = { ...formData, image: imageUrl };

      if (editingPost) {
        const { error } = await supabase
          .from("blog_posts")
          .update(dataToSave)
          .eq("id", editingPost.id);

        if (error) throw error;
        toast.success("Пост обновлен!");
      } else {
        const { error } = await supabase.from("blog_posts").insert([dataToSave]);

        if (error) throw error;
        toast.success("Пост добавлен!");
      }

      setShowForm(false);
      setEditingPost(null);
      setImageFile(null);
      resetForm();
      loadPosts();
    } catch (error: any) {
      console.error("Error saving post:", error);
      toast.error(`Ошибка: ${error.message}`);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
      toast.success("Пост удален!");
      setDeleteConfirm(null);
      loadPosts();
    } catch (error: any) {
      console.error("Error deleting post:", error);
      toast.error(`Ошибка: ${error.message}`);
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      date: post.date,
      category: post.category,
      image: post.image,
      readTime: post.readTime,
      content: post.content || "",
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      author: "",
      date: new Date().toISOString().split("T")[0],
      category: "Дизайн",
      image: "",
      readTime: "5 мин",
      content: "",
    });
    setImageFile(null);
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent-600"></div>
        <p className="mt-4 text-secondary-600 dark:text-secondary-400">Загрузка...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">Всего постов</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">{posts.length}</p>
        </div>
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">Категорий</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">
            {new Set(posts.map((p) => p.category)).size}
          </p>
        </div>
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">Авторов</p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white mt-2">
            {new Set(posts.map((p) => p.author)).size}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Управление блогом
        </h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingPost(null);
            resetForm();
          }}
          className="px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
        >
          + Добавить пост
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск постов..."
          className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
        />
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6 mb-6"
        >
          <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
            {editingPost ? "Редактировать пост" : "Новый пост"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Заголовок *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Краткое описание *
              </label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                required
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Автор *
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Дата *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Время чтения *
                </label>
                <input
                  type="text"
                  value={formData.readTime}
                  onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  placeholder="5 мин"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Категория *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                  required
                >
                  <option value="Дизайн">Дизайн</option>
                  <option value="Маркетинг">Маркетинг</option>
                  <option value="Разработка">Разработка</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Изображение *
                </label>
                <div className="space-y-3">
                  {/* Загрузка файла */}
                  <div>
                    <label className="block text-xs text-secondary-600 dark:text-secondary-400 mb-1">
                      Загрузить изображение (JPG, PNG, минимум 5MB)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      disabled={uploadingImage}
                      className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-accent-600 file:text-white hover:file:bg-accent-700 cursor-pointer disabled:opacity-50"
                    />
                    {uploadingImage && (
                      <p className="text-sm text-accent-600 mt-2">Загрузка изображения...</p>
                    )}
                  </div>
                  
                  {/* Или ввести URL */}
                  <div>
                    <label className="block text-xs text-secondary-600 dark:text-secondary-400 mb-1">
                      Или введите URL изображения
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({ ...formData, image: e.target.value });
                        setImageFile(null);
                      }}
                      className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  {/* Предпросмотр */}
                  {formData.image && (
                    <div className="mt-2">
                      <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">Предпросмотр:</p>
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg border border-secondary-300 dark:border-secondary-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Содержание (опционально)
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={6}
                className="w-full px-4 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg focus:ring-2 focus:ring-accent-500 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-all duration-200"
              >
                {editingPost ? "Обновить" : "Добавить"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingPost(null);
                  resetForm();
                }}
                className="px-6 py-3 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white font-semibold rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600 transition-all duration-200"
              >
                Отмена
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg overflow-hidden"
          >
            <div className="relative h-48 bg-secondary-900">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-secondary-900 dark:text-white mb-2">
                {post.title}
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-300 mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(post)}
                  className="px-4 py-2 bg-accent-600 text-white text-sm font-semibold rounded-lg hover:bg-accent-700 transition-colors"
                >
                  Редактировать
                </button>
                <button
                  onClick={() => setDeleteConfirm(post.id!)}
                  className="px-4 py-2 bg-accent-600/10 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 text-sm font-semibold rounded-lg hover:bg-accent-600/20 dark:hover:bg-accent-900/50 transition-colors"
                >
                  Удалить
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPosts.length === 0 && !isLoading && (
        <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
          {searchQuery ? "Посты не найдены по запросу" : "Посты не найдены. Добавьте первый пост!"}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-secondary-800 rounded-xl shadow-xl p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
                Подтверждение удаления
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                Вы уверены, что хотите удалить этот пост? Это действие нельзя отменить.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-4 py-2 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-colors"
                >
                  Удалить
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-white font-semibold rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-600 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
