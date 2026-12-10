# Cleaning Crew Scheduler

A web app that builds the weekly schedule for a building-cleaning crew automatically.
You enter your employees and the buildings (with how long each takes and how often it is cleaned),
and the app decides which day each building is cleaned and which employee goes, with start times for every visit.

Interface in **English and Greek** (switch from the header). Runs on **Firebase** (free Spark plan is enough).

![Schedule](docs/schedule.png)

## Features

- **Automatic weekly schedule**
  - Each building has a duration (e.g. 20′–60′) and either *N times a week* or specific days.
  - The app spreads visits evenly over Monday–Friday.
  - It groups buildings of the same area on the same route.
  - It balances working time between employees and respects the limits (max buildings per day, max shift length).
- **Rotating schedule (optional):** employees swap routes every week, every 2 weeks or every day. A building can also have a fixed employee.
- **Absences, leave and days off:** mark someone absent for a day, or record leave or sick leave for a date range. Their buildings are reassigned automatically, and a building can be moved by hand.
- **Holidays and closed days:** Greek public holidays, including the Easter-based ones, are calculated every year. You can add your own closed days, and buildings scheduled on a closed day move to another day of the same week.
- **Statistics:** load per day, working hours per employee, hours per building and per area, for a week, 4 weeks, a month or 3 months.
- **Printing:** day, week, a sheet per employee (with a signature column), and hours reports.
- **Excel import and export** of buildings and employees (templates in [`templates/`](templates)).
- **Sign-in and roles**
  - **Administrator:** everything.
  - **Shift supervisor:** everything except Settings and Users.
  - **Employee:** sees only their own schedule, 6 weeks ahead, on their phone.
- **Branches** (cities or offices): each branch has its own data and users. An *administrator of all branches* switches between them.
- Access is enforced by **Firestore security rules**, not only by the page.

![Statistics](docs/statistics.png)

## Setup

1. **Create a Firebase project** at <https://console.firebase.google.com> (Analytics not needed).
2. **Authentication:** go to Get started → Sign-in method and enable **Email/Password**.
   *Optional:* under Templates → Template language, pick the language of password emails.
3. **Firestore Database:** Create database → choose a location (e.g. `eur3` for Europe) → *Production mode*.
4. **Web app:** go to ⚙ Project settings → Your apps → **Web** (`</>`), tick *Firebase Hosting*, then copy the `firebaseConfig` values into **`public/config.js`**.
5. **Brand:** in `public/config.js` set your company `name`, an optional `logo` file (put it in `public/`), `colors`, the default `lang` and the first `branches`.
6. **Deploy** (needs [Node.js](https://nodejs.org)):
   - Windows: double-click **`deploy.bat`**
   - macOS / Linux: `./deploy.sh`

   On the first run it asks you to sign in to Google and choose the project. It uploads the site **and** the security rules.
7. Open `https://<your-project>.web.app`. The first screen is **First setup**, where you create the *administrator of all branches*. Add everyone else from the **Users** tab; each new user gets an email to set their own password.

To update later, change the files and run the deploy script again. Your data stays in Firestore.

## Excel format

| Sheet | Columns |
|---|---|
| Buildings | Building · Area · Minutes · Times/week · Days · Fixed employee |
| Employees | Name · Working days · Max per day |

- **Times/week:** 1–5, and the app picks the days.
- **Days:** use instead of Times/week for specific days, e.g. `Mon,Wed,Fri`, `Mon-Fri` or `135`. Greek day names work too.
- Empty **Working days** means Monday–Friday. Empty **Max per day** means the general setting.

Greek column names are accepted as well (see `templates/template-el.xlsx`).

## Data model (Firestore)

```
meta/setup                      first-setup marker
meta/branches                   { list: [{id, name}] }
users/{uid}                     { name, email, role: admin|shift|employee, branch: <id>|"*", empId, active }
branches/{b}/data/state         the whole schedule of a branch (employees, buildings, settings, leave, …)
branches/{b}/my/{employeeId}    the published 6-week schedule of one employee
```

## Translations

The interface text lives in `public/index.html` (Greek). `public/i18n-en.js` maps it to English: exact phrases, patterns for text with numbers, and single words. To add a language, copy that file and translate the right-hand side.

## Files

```
public/index.html     the app (single file, no build step)
public/config.js      Firebase settings, brand, default language, branches
public/i18n-en.js     English dictionary
firestore.rules       security rules
firebase.json         hosting + rules config
deploy.bat/.sh        one-click deploy
templates/            Excel templates (EN, EL)
```

## Notes

- Working hours are calculated from the schedule, not from clock-in.
- Employee names, schedules and leave (including sick leave) are personal data. Keep the security rules deployed, and tell your staff what is recorded.
- Libraries: Firebase JS SDK and SheetJS (loaded from CDN).

---

Created by **Athanasios Moutsoglou**.
© Athanasios Moutsoglou. All rights reserved.
