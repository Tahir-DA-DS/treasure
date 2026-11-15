# Add a school

Each school is one deployment of this same code with its own database. Two are included: `bright-hills` and `treasure-crest`.

## 1. Settings file
Copy `backend/schools/treasure-crest.js` to `backend/schools/<new-id>.js`. Set `id` to the same text as the file name, then edit:

- `name`, `address`, `phones`, `motto`, `currency`
- `theme`: `primary` (border ticks, name), `accent` (corner curls), `paper` (page colour)
- `marks`: CA1, CA2, exam and total (`a + b + e` must equal `total`)
- `grades`: `[lowest mark, letter, remark, range text]`, highest first, last one starts at 0
- `behaviour`: exactly five items
- `features`: `fees`, `subjectPosition`, `attendanceLabel`, `showPosition` (`always` or `setting`), `statusLevels` (levels that get Promoted/Repeated)
- `classes` and `subjects`: used by "Create default classes"
- `template`: `brightHills` or `treasureCrest`. A different page layout needs a new file in `frontend/src/print/templates/` and one line in `frontend/src/print/sheet.js`.

The server refuses to start, with a clear message, if the file is inconsistent.

## 2. Logo and icons
Create `frontend/schools/<new-id>/` with `logo.jpg`, `icon-192.png`, `icon-512.png` and `manifest.webmanifest` (copy and edit the Treasure Crest one).

## 3. Test on your computer
- `backend/.env`: `SCHOOL=<new-id>` (use a new database name in `MONGODB_URI`)
- `frontend/.env`: `VITE_SCHOOL=<new-id>`
- `npm run dev` in both folders.

## 4. Deploy
Create a new MongoDB database (or Atlas cluster), a new Render service with `SCHOOL=<new-id>` and a new Vercel project with `VITE_SCHOOL=<new-id>` and `VITE_API_URL`. Add the Vercel address to `FRONTEND_URL` on Render.

Because each school has its own database and secrets, changing one school never touches another.
