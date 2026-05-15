# Automation Test Assignment

**Submitted by:** Troyee Dev

UI automation for [saucedemo.com](https://www.saucedemo.com/) and API automation for [reqres.in](https://reqres.in/api).

---

## Tech Stack

- **Language:** JavaScript (Node.js)
- **UI:** Selenium WebDriver + Mocha + Chai
- **API:** Postman + Newman

---

## Project Structure

```
saucedemo-automation/
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── postman/
│   ├── Assignment-on-module-15.postman_collection.json
│   └── Reqres.postman_environment.json
├── reports/                                  (generated after running tests)
│   ├── api-report.html
│   ├── ui-report.html
│   ├── ui-report.json
│   └── assets/                               (CSS/fonts for the HTML report)
└── tests/
    ├── driver.js
    ├── testData.js
    ├── pages/
    │   ├── LoginPage.js
    │   ├── InventoryPage.js
    │   ├── CartPage.js
    │   └── CheckoutPage.js
    └── specs/
        ├── q1.lockedUser.test.js
        ├── q2.standardUser.test.js
        └── q3.performanceUser.test.js
```

---

## Prerequisites

- Node.js 16 or higher
- Google Chrome installed

Check:
```bash
node -v
```

---

## Setup

```bash
npm install
```

---

## Run the tests

### UI tests

| Command | What it does |
|---|---|
| `npm run test:q1` | Runs only Q1 |
| `npm run test:q2` | Runs only Q2 |
| `npm run test:q3` | Runs only Q3 |
| `npm run test:all` | Runs Q1, Q2, Q3 sequentially |
| `npm run test:report` | Runs all three and generates an HTML report at `reports/ui-report.html` |

### API tests

```bash
npm run test:api
```
HTML report is generated at `reports/api-report.html`.

### Run everything (UI + API + reports)

```bash
npm run test:full
```

---

## Question Mapping

### UI
- **Q1** — `tests/specs/q1.lockedUser.test.js` — locked_out_user login error message
- **Q2** — `tests/specs/q2.standardUser.test.js` — full purchase journey with 3 items
- **Q3** — `tests/specs/q3.performanceUser.test.js` — performance_glitch_user with Z-A sort

### API (inside the Postman collection)
- **Q3** — Login and capture authToken
- **Q4** — GET user by id, verify name and email
- **Q5** — PUT update profile, verify updatedAt
- **Q6** — PATCH single field, verify only that field changed
- **Q8** — Bad requests, all return 4xx

Every API request validates the response status code.

---

## Notes

- For Q2 I added: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt.
- For Q3 the first product after Z-A sort is captured dynamically (it's the Test.allTheThings() T-Shirt).
- Reports go to the `reports/` folder.
