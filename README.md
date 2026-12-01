# English-Up — Offline Android app

## Project contents
- Original dark blue / purple English-Up design retained.
- Capacitor Android project configuration and GitHub Actions APK workflow.
- Offline operation: no website, backend, API, or internet connection required for lessons.
- Built-in administrator can create and delete student accounts and change each student's CEFR level.
- Student sees lessons and vocabulary for the level assigned by the administrator.
- Interface language selector: Қазақша / Русский / English. Core navigation and account-management labels are translated; lesson teaching text and vocabulary translations are currently in English and Kazakh.
- 10,080 structured offline lesson units: 1,680 each for A1, A2, B1, B2, C1, C2.
- Each unit includes a lesson goal, grammar focus and tip, example, five vocabulary entries, a short reading passage, a dialogue, a speaking prompt, a writing prompt, and five practice task types: vocabulary translation, fill in the blank, sentence ordering, reading comprehension, and dialogue response. This produces 50,400 distinct task prompts across the 10,080 lessons. The 84 lessons within each topic and level use different five-word combinations. Vocabulary and grammar concepts can recur for spaced practice, but complete five-word sets and task prompts are not repeated.
- Lesson list is paginated (30 items per page).
- Student XP, completed lessons, and accounts are saved locally on the device.

## Administrator
- Login: `admin@english-up`
- Password: `englishup`
- Only the built-in administrator screen can create student accounts inside the app.

## Validate and build
Run `npm install`, then `npm run build` to validate the complete lesson bank. The validation checks the 10,080 lesson count, 1,680 lessons per level, level separation, unique five-word sets per topic and level, 50,400 distinct task prompts, five vocabulary entries, and five valid task types per lesson.

### Build APK with GitHub Actions
1. Upload the contents of this folder to the root of a GitHub repository.
2. Open **Actions** and select **Build ENGLISH UP APK**.
3. Press **Run workflow**.
4. When the workflow completes successfully, download the `english-up-debug-apk` artifact.

## Offline storage and security limits
Accounts and progress are stored on this device only. They do not synchronize to another phone and may be lost if app data is cleared or the app is uninstalled. The built-in admin password is included in the offline app; this is a simple local classroom/admin gate, not secure server-side authentication. Do not use it to protect sensitive information.

## Curriculum note
The 10,080 units are generated offline from CEFR-level grammar targets and curated topic vocabulary. Each level has its own learning objectives and tasks, and students only see the level assigned by the administrator. Vocabulary and grammar concepts may recur as reinforcement; the full five-word combinations and quiz prompts are unique. This is structured practice content, not 10,080 individually authored textbook chapters. Vocabulary translations are currently Kazakh.
