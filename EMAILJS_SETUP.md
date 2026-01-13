# Настройка EmailJS для формы контакта

## Шаг 1: Регистрация на EmailJS

1. Перейдите на [https://www.emailjs.com/](https://www.emailjs.com/)
2. Создайте бесплатный аккаунт
3. Подтвердите email

## Шаг 2: Создание Email Service

1. В панели управления перейдите в **Email Services**
2. Нажмите **Add New Service**
3. Выберите ваш email провайдер (Gmail, Outlook и т.д.)
4. Следуйте инструкциям для подключения
5. Скопируйте **Service ID**

## Шаг 3: Создание Email Templates

### Шаблон 1: Для команды (получение заявок)

1. Перейдите в **Email Templates**
2. Нажмите **Create New Template**
3. Используйте следующий шаблон:

```
Subject: Новая заявка: {{subject}}

От: {{from_name}}
Email: {{from_email}}

{{message}}

---
Это сообщение отправлено через форму контакта RevOrgs.
```

4. Скопируйте **Template ID** (это будет основной шаблон)

### Шаблон 2: Для клиента (благодарственное письмо)

1. Создайте еще один шаблон в **Email Templates**
2. Используйте следующий шаблон:

```
Subject: Спасибо за обращение!

Здравствуйте, {{to_name}}!

Спасибо за интерес к нашим услугам! Мы получили вашу заявку и свяжемся с вами в ближайшее время.

{{message}}

С уважением,
Команда RevOrgs
```

3. Скопируйте **Template ID** для благодарственного письма

## Шаг 4: Получение Public Key

1. Перейдите в **Account** → **General**
2. Найдите **Public Key**
3. Скопируйте его

## Шаг 5: Настройка переменных окружения

1. Создайте файл `.env.local` в корне проекта
2. Добавьте следующие переменные:

```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
NEXT_PUBLIC_EMAILJS_THANK_YOU_TEMPLATE_ID=your_thank_you_template_id_here
```

**Примечание:** Если у вас нет отдельного шаблона для благодарственного письма, можно использовать тот же `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` для обеих переменных.

3. Перезапустите dev сервер

## Готово! 

Форма контакта теперь будет отправлять письма на ваш email.
