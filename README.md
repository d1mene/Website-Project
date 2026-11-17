# Gadget Hub

Интернет-магазин гаджетов: React (фронтенд, порт 5173) + FastAPI (бэкенд, порт 8000).

## Запуск бэкенда (VS Code, терминал)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows;  на macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python generate_data.py         # только если нужно пересоздать goods.json
uvicorn main:app --reload --port 8000
```

- Swagger (проверка API без фронтенда): http://localhost:8000/docs
- Тесты: `pytest -v` (работают на копии данных, реальные заказы не трогают)
- Вход: логин `admin`, пароль `gadget2024` (хеш в `backend/data/users.json`)

## API

| Метод | Путь | Доступ | Назначение |
|---|---|---|---|
| POST | /login | все | `{login, password}` → cookie `session` (HttpOnly). 401 при неверных данных |
| POST | /logout | все | завершает сессию |
| GET | /me | вход | кто сейчас залогинен (401, если никто) |
| GET | /goods | все | все 41 товар |
| GET | /orders | вход | заказы пользователя, новые первыми |
| POST | /orders | вход | создаёт заказ; цены и сумму бэкенд считает сам |

Тело `POST /orders`:
```json
{ "items": [{"goodId": 1, "qty": 2}], "email": "a@b.ru", "phone": "+7 999 123-45-67",
  "delivery": "pickup", "address": null, "payment": "card", "packaging": true }
```
`email` обязателен, `phone` нет, `address` обязателен при `delivery: "delivery"`.
`delivery`: `pickup | delivery`; `payment`: `card | cash`.

## Данные (`backend/data/`)

- `goods.json` — создаётся `generate_data.py`. Товары 1–32 из архива (названия и картинки),
  33–41 из макета. Цены, рейтинги, описания, характеристики и даты у архивных товаров придуманы.
- Типы и цвета хранятся готовыми русскими названиями, фильтры на фронте строятся из данных.
- `users.json` — один пользователь, пароль в виде PBKDF2-хеша.
- `orders.json` — три стартовых заказа из макета + новые.

## Ассеты (`frontend/public/`)

`images/goods/image_N.png` (N = id товара; 33–41 вытащены из .fig, у iPhone и Watch4 убран фон),
`images/icons`, `images/social`, `images/banner-bg.png` (фон баннера из .fig), `fonts/Rubik-VariableFont_wght.ttf`.
Иконок корзины, крестика, звезды, стрелок и преимуществ в материалах нет, их нужно нарисовать SVG по макету.
