## Реализовано
- Вывод пользователей в таблице
- Поиск
- Пагинация
- Модальное окно с деталями пользователя
- Изменение ширины колонок таблицы (минимально 50px, максимально 150px)
- Ширина таблицы 100% экрана, ограничение 1400px
- Только FetchAPI для HTTP-запросов

## Технологии
- TypeScript (React)
- HTML
- CSS/SCSS
- Tanstack/React Query
- BEM
- Feature-module

## Архитектура

### Структура
--- Описать

### Работа с серверным состоянием
Использую TanStack Query, потому что:
- кеширование и ретраи из коробки
- обработка loading/error states без ручных флагов
- queryKey зависит от сортировки/фильтров/пагинации — при изменении
  автоматически идёт новый запрос

## Установка

```bash
# Клонирование
git clone https://github.com/SergeyDultsev/infotecs-test-2026
```

```bash
# Создать .env
copy .env.example .env
```

```bash
# Установка пакетов
npm i
```

```bash
# Запуск сервера
npm run dev
```

## Источники
- [DummyJSON](https://dummyjson.com/docs/users)