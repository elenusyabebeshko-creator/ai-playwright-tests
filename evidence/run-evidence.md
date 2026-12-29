# Run evidence — HW 7.1 Add car

- Tool: Codex extension for VS Code (перевірка локаторів); фінальний запуск — вручну в терміналі VS Code; чернетка тесту — Claude
- Command: `npx playwright test tests/add-car.spec.ts --project=chromium`
- Timestamp: `2026-12-29T18:19:15+02:00` (зафіксовано одразу після запуску)
- Environment: `Windows 10.0.26300.10251, Node v24.17.0, Playwright Chromium, https://qauto.forstudy.space`
- Actual: `1 passed (6.2s)`

## Дослівний output

```text
Running 1 test using 1 worker

  ✓  1 [chromium] › tests\add-car.spec.ts:3:5 › guest can add Audi TT to Garage (5.4s)

  1 passed (6.2s)

To open last HTML report run:

  npx playwright show-report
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

- FACTS: форма має `role=dialog`; Audi і TT є у списках і вибрані за замовчуванням; тест пройшов без retry.
- ASSUMPTIONS: немає.
- RISKS: зміна назв елементів у UI зламає локатори.
- HUMAN CORRECTION: дозволено запуск CLI поза sandbox через EPERM; використано сесію `default` замість `hw7`; погоджено запуск зі зміненим локатором Mileage.
- DECISION: `ACCEPT` — тест пройшов, локатори звірено з UI, `Audi TT` з'явився в Garage.
