# LUMI dance academy

**LUMI dance academy** – навчальна вебплатформа для інтерактивного вивчення базових елементів бальних танців.

Платформа допомагає розбирати танцювальні рухи крок за кроком: сторінки рухів містять навчальні інструкції, професійні поради та 3D-візуалізацію. Система також підтримує прогрес користувача, досягнення, друзів, чат, сповіщення та змагальні виклики.

## Технології

Проєкт складається з двох частин:

- `frontend` – React + Vite + TypeScript;
- `backend` – Node.js + Express + TypeScript + PostgreSQL + Knex.

Для локального запуску бази даних використовується Docker Compose.

## Передумови

Перед запуском потрібно встановити:

- Node.js;
- npm;
- Docker Desktop;
- Git.

## 1. Клонування репозиторію

```bash
git clone <repository-url>
cd <repository-folder>
```

## 2. Налаштування змінних середовища

У репозиторії не зберігаються реальні `.env` файли з паролями та секретами. Для локального запуску потрібно створити власні файли на основі `.env.example`.

### Backend

```bash
cp backend/.env.example backend/.env
```

У файлі `backend/.env` потрібно перевірити налаштування бази даних, JWT і поштового сервісу.

Змінні `EMAIL_USER`, `EMAIL_APP_PASSWORD` і `EMAIL_FROM` використовуються для відновлення доступу через email. Для локального запуску потрібно вказати власну пошту та власний app password. Якщо використовується Gmail, потрібно ввімкнути двофакторну автентифікацію та створити окремий App Password.

### Frontend

```bash
cp frontend/.env.example frontend/.env
```

## 3. Запуск бази даних

Із кореня проєкту запустіть PostgreSQL через Docker Compose:

```bash
docker compose up -d postgres
```

База даних буде доступна на порту `5433`.

## 4. Встановлення залежностей

### Backend

```bash
cd backend
npm install
```

### Frontend

В іншому терміналі перейдіть у директорію `frontend`:

```bash
cd frontend
npm install
```

## 5. Міграції та початкові дані

Після запуску PostgreSQL потрібно створити таблиці та додати початкові дані.

У директорії `backend` виконайте:

```bash
npm run migrate:latest
npm run seed:run
```

Міграції створюють структуру бази даних, а seed-файли додають початковий навчальний контент, досягнення та інші необхідні дані.

## 6. Запуск backend

У директорії `backend` виконайте:

```bash
npm run dev
```

Backend буде доступний за адресою:

```text
http://localhost:3000
```

API працює за адресою:

```text
http://localhost:3000/api
```

## 7. Запуск frontend

У директорії `frontend` виконайте:

```bash
npm run dev
```

Frontend буде доступний за адресою:

```text
http://localhost:5173
```

## 8. Зупинка бази даних

Щоб зупинити контейнер PostgreSQL:

```bash
docker compose down
```

Щоб видалити контейнер разом із даними:

```bash
docker compose down -v
```

## 9. Тестування

### Backend

```bash
cd backend
npm run test
```

Запуск тестів із покриттям:

```bash
npm run test:coverage
```

### Frontend

```bash
cd frontend
npm run test
```

Запуск тестів із покриттям:

```bash
npm run test:coverage
```
