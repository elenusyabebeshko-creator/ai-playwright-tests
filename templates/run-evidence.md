# Run evidence — HW 7.1 Add car

- Tool: Codex extension for VS Code (перевірка локаторів і запуск); чернетка тесту — Claude
- Command: `npx playwright test tests/add-car.spec.ts --project=chromium`
- Timestamp: `<дата й час запуску>`
- Environment: `Windows 10.0.26300.10251, Node v24.17.0, Playwright Chromium, https://qauto.forstudy.space`
- Actual: `<останній рядок output>`

## Дослівний output

```text
<повний output тесту з Codex>
```

## Джерела

| Елемент      | Локатор з UI (Playwright CLI)                   | Збіг із чернеткою тесту                   |
| ------------ | ----------------------------------------------- | ----------------------------------------- |
| Guest log in | `getByRole('button', { name: 'Guest log in' })` | Так                                       |
| Add car      | `getByRole('button', { name: 'Add car' })`      | Так                                       |
| Brand        | `getByLabel('Brand')`                           | Так                                       |
| Model        | `getByLabel('Model')`                           | Так                                       |
| Mileage      | `getByRole('spinbutton', { name: 'Mileage' })`  | Ні: у чернетці був `getByLabel`, замінено |
| Add          | `getByRole('button', { name: 'Add' })`          | Так                                       |

Assertions: URL `/panel/garage` і видимий `Audi TT` — `specs/add-car.md`.

- FACTS: форма має `role=dialog`; Audi і TT є у списках і вибрані за замовчуванням.
- ASSUMPTIONS: <немає / що не підтверджено>
- RISKS: зміна назв елементів у UI зламає локатори.
- HUMAN CORRECTION: дозволено запуск CLI поза sandbox через EPERM; використано сесію `default` замість `hw7`; погоджено запуск зі зміненим локатором Mileage.
- DECISION: `<ACCEPT або STOP>` — <причина>
