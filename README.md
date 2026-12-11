# Хмарні обчислення — варіант 3

ЛР2: годинник із поточним місцевим часом користувача.
ЛР3: GitHub Actions matrix, Node.js 22 та 24, запуск `npm test`.
ЛР4: PostgreSQL, таблиця employee з посиланням на керівника.

## Запуск

Потрібен Node.js 22 або новіший. Зовнішніх npm-залежностей немає.

```sh
npm test
npm start
```

Відкрити http://localhost:3000. Render: Node, build `npm test`, start `npm start`.
Сервер читає PORT із середовища; перевірка стану — `/health`.

## База даних

Виконати `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f employees.sql` у новій базі PostgreSQL.
DATABASE_URL зберігати лише локально як секрет. Навчальні ПІБ у SQL вигадані,
не описують реальних працівників. Пошук без керівника: `manager_id IS NULL`.
