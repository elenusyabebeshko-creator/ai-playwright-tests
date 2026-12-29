# Run evidence — HW 7.1 Add car

- Tool: Claude (cloud workspace) — чернетка тесту й перший запуск
- Command: `npx playwright test tests/add-car.spec.ts --project=chromium`
- Timestamp: `2026-12-29T16:48:37+02:00`
- Environment: `Linux x64, Node v22.24.0, Playwright 1.62.1, Playwright Chromium build 1243 (замість штатного 1234), https://qauto.forstudy.space`
- Exit code: `1`
- Actual: `1 failed` — `Error: page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://qauto.forstudy.space/`

## Дослівний output

```text

Running 1 test using 1 worker

  ✘  1 [chromium] › tests/add-car.spec.ts:3:5 › guest can add Audi TT to Garage (364ms)
  ✘  2 [chromium] › tests/add-car.spec.ts:3:5 › guest can add Audi TT to Garage (retry #1) (215ms)


  1) [chromium] › tests/add-car.spec.ts:3:5 › guest can add Audi TT to Garage ──────────────────────

    Error: page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://qauto.forstudy.space/
    Call log:
      - navigating to "https://qauto.forstudy.space/", waiting until "load"


      3 | test('guest can add Audi TT to Garage', async ({ page }) => {
      4 |   // Setup: guest login
    > 5 |   await page.goto('/');
        |              ^
      6 |   await page.getByRole('button', { name: /guest log in/i }).click();
      7 |   await expect(page).toHaveURL(/panel\/garage/);
      8 |
        at /home/claude/x/playwright-starter/tests/add-car.spec.ts:5:14

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium/test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium/error-context.md

    attachment #3: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium/trace.zip
    Usage:

        npx playwright show-trace test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

    Retry #1 ───────────────────────────────────────────────────────────────────────────────────────

    Error: page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://qauto.forstudy.space/
    Call log:
      - navigating to "https://qauto.forstudy.space/", waiting until "load"


      3 | test('guest can add Audi TT to Garage', async ({ page }) => {
      4 |   // Setup: guest login
    > 5 |   await page.goto('/');
        |              ^
      6 |   await page.getByRole('button', { name: /guest log in/i }).click();
      7 |   await expect(page).toHaveURL(/panel\/garage/);
      8 |
        at /home/claude/x/playwright-starter/tests/add-car.spec.ts:5:14

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium-retry1/test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium-retry1/error-context.md

    attachment #3: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium-retry1/trace.zip
    Usage:

        npx playwright show-trace test-results/add-car-guest-can-add-Audi-TT-to-Garage-chromium-retry1/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  1 failed
    [chromium] › tests/add-car.spec.ts:3:5 › guest can add Audi TT to Garage ───────────────────────
```

## Джерела

| Елемент | Джерело |
|---|---|
| setup: `Guest log in`, URL `/panel/garage` | `tests/guest-garage.spec.ts`, `specs/guest-garage.md` |
| дані: Audi, TT, 12000 | `specs/add-car.md` |
| locator/action: `Add car`, dialog, `Brand`, `Model`, `Mileage`, `Add` | назви полів — `specs/add-car.md`; ролі, dialog і кнопка `Add` — ASSUMPTION, поточним UI не підтверджені |
| assertions: URL Garage, видимий `Audi TT` | `specs/add-car.md` |

- FACTS: TypeScript-перевірка пройшла. Обидві спроби (retry #1 увімкнено в config) зупинилися на `page.goto`: мережа середовища блокує `qauto.forstudy.space`. До UI тест не дійшов.
- ASSUMPTIONS: локатори форми `Add car` ще не звірені з accessibility snapshot.
- RISKS: accessible names у поточному UI можуть відрізнятися від очікуваних.
- HUMAN CORRECTION: ще не було.
- DECISION: `STOP` — environment/network blocker, це не дефект продукту. Потрібні перевірка локаторів і повторний запуск на комп'ютері з доступом до QAuto.
