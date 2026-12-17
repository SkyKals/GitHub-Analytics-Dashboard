# Лабораторна робота №6 — GitHub Analytics Dashboard

Дашборд показує публічні репозиторії організації `github`. Головна сторінка й деталі репозиторію використовують спільну бібліотеку компонентів React і TypeScript.

## Виконання завдань ЛР6

1. **Дизайн-токени.** Кольори, типографіку, відступи, радіуси й тіні зібрано в [tokens.css](src/app/tokens.css). Коли змінюється тема, картки отримують новий колір фону через `--surface`, а підписи — через `--text-muted`.
2. **Бібліотека компонентів.** Вигляд і стан елемента задають через props. Наприклад, [Button](src/components/atoms/Button/Button.tsx) показує активний тип графіка та дає змогу скинути фільтри.
3. **Атомарна структура.** [Атоми](src/components/atoms) — окремі елементи, наприклад кнопка або поле введення. [Молекули](src/components/molecules) поєднують кілька елементів. Так FormField додає до поля підпис і текст помилки. [Організми](src/components/organisms) формують цілі блоки сторінки, зокрема панель фільтрів і таблицю.
4. **Storybook.** У [прикладах](src/components/organisms/FilterPanel/FilterPanel.stories.tsx) можна змінювати props і тему без запитів до GitHub.
5. **Рефакторинг дашборду.** На [головній](src/pages/dashboard/DashboardPage.tsx) вибірка репозиторіїв визначає показники, графік і вміст таблиці. [RepositoryTable](src/features/repositories/components/table/RepositoryTable.tsx) задає колонки для DataTable. На [сторінці деталей](src/pages/repository-details/RepositoryDetailsPage.tsx) картки показують опис, issues і контриб’юторів. Кнопка обраного на обох сторінках працює з одним записом у Zustand.

## Бібліотека компонентів

| Компоненти | Як використовувати |
| --- | --- |
| [Button](src/components/atoms/Button/Button.tsx), [Badge](src/components/atoms/Badge/Badge.tsx), [Spinner](src/components/atoms/Spinner/Spinner.tsx) | Для кнопки й позначки виберіть `variant`. Розмір кнопки та індикатора задає `size`. |
| [Input](src/components/atoms/Input/Input.tsx), [Select](src/components/atoms/Select/Select.tsx), [FormField](src/components/molecules/FormField/FormField.tsx) | Передайте однакове значення в `htmlFor` підпису й `id` поля. Для помилки задайте `invalid` та зв’яжіть поле з повідомленням через `aria-describedby` зі значенням `<id>-error`. |
| [Card](src/components/molecules/Card/Card.tsx), [KpiCard](src/components/molecules/KpiCard/KpiCard.tsx) | Картка приймає довільний вміст. Для показника передайте назву, значення й за потреби іконку. [Приклад на головній](src/pages/dashboard/components/RepositoryKpis.tsx). |
| [FilterPanel](src/components/organisms/FilterPanel/FilterPanel.tsx) | Передайте поля як дочірні елементи, кнопки в `actions`. Для вертикального розташування задайте `layout="stack"`. |
| [DataTable](src/components/organisms/DataTable/DataTable.tsx) | Передайте рядки, опис колонок і функцію `getRowKey`. Натискання на заголовок викликає `onSortChange`, а порядок рядків визначає батьківський компонент. |

## Межі даних

Пошук обмежений організацією `github` і першою сторінкою до **100** репозиторіїв; пагінації немає. KPI й графік обчислюються лише за отриманою вибіркою, а не за всіма репозиторіями організації. Один репозиторій додає одиницю до своєї основної мови; мова без значення позначена «Не вказано». Якщо GitHub повідомляє про неповні результати, дашборд показує попередження для показників і графіка.

Сторінка деталей запитує до **30** відкритих issues і до **30** контриб’юторів з перших сторінок відповідних API. Помилка одного з цих двох списків не приховує інший. Обране є локальною позначкою у store, а не GitHub stars чи API-записом.

## Запуск

Потрібні Node.js `^20.19.0 || ^22.13.0 || >=24` та npm.

```sh
npm ci
npm run dev
```

Відкрийте адресу, яку виведе Vite (зазвичай `http://localhost:5173`). Запити до публічного GitHub API залежать від мережі та його лімітів.

## Storybook

```sh
npm run storybook
```

Відкрийте `http://localhost:6006`. У розділі Foundations можна порівняти кольори, типографіку й відступи. У розділах Atoms, Molecules та Organisms кожен компонент має сторінку Docs з описом props і прикладами. У вкладці Controls можна змінювати значення props, а на панелі інструментів — перемикати світлу й темну теми.

Щоб перевірити взаємодію компонентів, відкрийте FilterPanel, заповніть поля й натисніть «Скинути». У DataTable натисніть «Кількість» двічі, щоб побачити обидва напрямки сортування. Приклади працюють на локальних даних.

[Конфігурація](.storybook/main.ts) · [Теми](.storybook/preview.tsx) · [Токени](src/components/Tokens.stories.tsx) · [Приклади таблиці](src/components/organisms/DataTable/DataTable.stories.tsx)

Команда `npm run build-storybook` збирає статичну версію в `storybook-static/`.

## Перевірка

```sh
node --experimental-strip-types --test tests/*.test.ts
npm run lint
npm run typecheck
npm run build
git diff --check
```
