# MotoLog
A web application designed to track motorcycle maintenance logs and scheduled service tasks.
It helps riders and mechanics organize repairs, inspections, and consumable replacements efficiently.

## Data model

| Field | Type | Notes |
| --- | --- | --- |
| title | text | required, max 100 chars (bike model + task) |
| is_done | boolean | toggled from the list, default false |
| type | fixed values | Consumables, Repair, Inspection |
| system | relation | Transmission, Brakes, Engine, Electrical (from stage 10) |
| user | relation | the owner of the item (from stage 11) |

Sample data used across all stages:
1. Yamaha MT-07 - Oil and filter change, active, Consumables
2. Honda Hornet - Brake pads replacement, done, Repair
3. Kawasaki Ninja 400 - Chain slack check, active, Inspection

## AI usage

| Tool | Used for |
| --- | --- |
| Gemini | data model structure, Stage 1 html and css layout, generating JavaScript code, help with console tests |


Details per stage: see the `ai-log/` folder.

## How to run
Open `index.html` in a browser. No build step, no server.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Stage 2: data logic
Plain JavaScript, no DOM. moto.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## Stage 4: components
The list is rendered from the data, through two components:
- `InterventiiList` receives the whole array and renders one card per item
- `InterventieCard` receives a single item through props and displays it

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load
and shows a loading state and an error state.
 npm run api # terminal 1, http://localhost:3001
 npm run dev # terminal 2, http://localhost:5173

## Stage 7: form and validation
Tasks can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/tasks/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.
## How to run
 cd backend && npm install && npm run dev # terminal 1, port 3001
 cd frontend && npm install && npm run dev # terminal 2, port 5173

 ## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys,
parameterized queries and a JOIN that brings the category name with every
task. Editing is done on the detail page.
 
cp .env.example .env

cp backend/.env.example backend/.env

docker compose up -d

## Stage 11: authentication
Register and login with hashed passwords and JWT. Every task belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@taskflow.local and bogdan@taskflow.local,
password parola123.


## Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/README.md?plain=1#L1-L33) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/README.md?plain=1#L20-L26) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/ai-log/etapa-01.md?plain=1#L1-L29) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/index.html#L10-L63) | open the page |
| S1-R5 | finished card looks different | [style.css#L..](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/style.css#L161-L164) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [desktop](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/style.css#L60-L68), [mobile](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/style.css#L171-L175) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [focus](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/style.css#L166-L169), [darkmode](https://github.com/Hoboc0p/MotoLog/blob/639428ee690823ea8a569ad1592a912a4135fa35/style.css#L20-L29) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/639428ee690823ea8a569ad1592a912a4135fa35) | commit history |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [index.html#L..](https://github.com/Hoboc0p/MotoLog/blob/573d4f5c660e9a0afb9e477266d1fc469702a50c/index.html#L66) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [interventii.js#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/573d4f5c660e9a0afb9e477266d1fc469702a50c/interventii.js#L4-L8) | read |
| S2-R3 | list, count, search, add, toggle, delete | [interventii.js#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/573d4f5c660e9a0afb9e477266d1fc469702a50c/interventii.js#L10-L63) | console output |
| S2-R4 | add rejects empty name and invalid tag | [interventii.js#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/573d4f5c660e9a0afb9e477266d1fc469702a50c/interventii.js#L31-L42) | read |
| S2-R5 | original array unchanged after add | [interventii.js#L..](https://github.com/Hoboc0p/MotoLog/blob/573d4f5c660e9a0afb9e477266d1fc469702a50c/interventii.js#L74) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-2-data-logic), [ai-log/etapa-02.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-02.md#stage-2-ai-log) | read |
| S2-R7 | commit "Stage 2" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/573d4f5c660e9a0afb9e477266d1fc469702a50c) | commit history |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/Hoboc0p/MotoLog/blob/56285b3d04f55c82a553c40b4a54b00fb0315513/frontend/package.json#L6-L11) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/56285b3d04f55c82a553c40b4a54b00fb0315513/frontend/src/App.jsx#L6-L19) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L..-L..](https://github.com/Hoboc0p/MotoLog/blob/56285b3d04f55c82a553c40b4a54b00fb0315513/frontend/src/App.jsx#L2-L4) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/Hoboc0p/MotoLog/blob/56285b3d04f55c82a553c40b4a54b00fb0315513/frontend/src/App.css#L1-L182) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/Hoboc0p/MotoLog/blob/56285b3d04f55c82a553c40b4a54b00fb0315513/frontend/.gitignore#L10) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-3-vite-and-react-project), [ai-log/etapa-03.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-03.md#stage-3-ai-log) | read |
| S3-R7 | commit "Stage 3" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/56285b3d04f55c82a553c40b4a54b00fb0315513) | commit history |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Hoboc0p/MotoLog/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/LogCard.jsx#L8-L20](https://github.com/Hoboc0p/MotoLog/blob/d219fc74dfc6d3fec412345087e4e5b7f04afb2e/frontend/src/components/InterventieCard.jsx#L7-L19) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/LogList.jsx#L10-L14](https://github.com/Hoboc0p/MotoLog/blob/d219fc74dfc6d3fec412345087e4e5b7f04afb2e/frontend/src/components/InterventiiList.jsx#L8-L14) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/LogList.jsx#L4-L6](https://github.com/Hoboc0p/MotoLog/blob/d219fc74dfc6d3fec412345087e4e5b7f04afb2e/frontend/src/components/InterventiiList.jsx#L4-L6) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/LogCard.jsx#L12](https://github.com/Hoboc0p/MotoLog/blob/d219fc74dfc6d3fec412345087e4e5b7f04afb2e/frontend/src/components/InterventieCard.jsx#L11) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-4-components), [ai-log/etapa-04.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/d219fc74dfc6d3fec412345087e4e5b7f04afb2e) | commit history |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | [frontend/src/App.jsx#L16](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L22) | read |
| S5-R2 | toggling changes state and card look | [frontend/src/App.jsx#L29-L33](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L29-L33), [frontend/src/components/InterventieCard.jsx#L11-L16](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/components/InterventieCard.jsx#L11-L16) | click a checkbox |
| S5-R3 | delete removes the item | [frontend/src/App.jsx#L35-L37](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L35-L37), [frontend/src/components/InterventieCard.jsx#L26-L32](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/components/InterventieCard.jsx#L26-L32) | click Delete |
| S5-R4 | header counter derived, not in state | [frontend/src/App.jsx#L58](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L58) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [frontend/src/App.jsx#L29-L37](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L29-L37) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [frontend/src/App.jsx#L43-L47](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L43-L47), [frontend/src/App.jsx#L87-L89](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.jsx#L87-L89), [frontend/src/App.css#L21-L45](https://github.com/Hoboc0p/MotoLog/blob/a0e579a6c48bbe208bfa0541f5c1926c4726134f/frontend/src/App.css#L21-L45) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-5-local-state-and-events), [ai-log/etapa-05.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-05.md#stage-5-ai-log) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/a0e579a6c48bbe208bfa0541f5c1926c4726134f) | commit history |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/package.json#L11), [frontend/db.json](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/db.json#L1-L44) | open localhost:3001/interventii |
| S6-R2 | data no longer in React code | [frontend/src/App.jsx#L17](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/App.jsx#L17) | read |
| S6-R3 | loading message while waiting | [frontend/src/App.jsx#L18](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/App.jsx#L18), [frontend/src/App.jsx#L196](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/App.jsx#L196) | --delay 2000 |
| S6-R4 | error message when API is down | [frontend/src/App.jsx#L19](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/App.jsx#L19), [frontend/src/App.jsx#L198-L202](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/App.jsx#L198-L202) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [frontend/src/api.js#L1-L9](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/src/api.js#L1-L9), [frontend/.env.example](https://github.com/Hoboc0p/MotoLog/blob/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb/frontend/.env.example#L1) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-6-data-from-a-mock-api), [ai-log/etapa-06.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-06.md#stage-6-ai-log) | read |
| S6-R7 | commit "Stage 6: data from a mock API" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/d858558da0e0f1e9c0ef3c72a7b92d61e66a9cbb) | commit history |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | [frontend/src/components/TaskForm.jsx#L1-L117](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/components/InterventieForm.jsx#L1-L117) | read |
| S7-R2 | empty title shows an error, nothing is sent | [frontend/src/components/TaskForm.jsx#L28](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/components/InterventieForm.jsx#L28) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [frontend/src/App.jsx#L50-L53](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/App.jsx#L50-L53), [frontend/src/api.js#L26-L31](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/api.js#L26-L31) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [frontend/src/App.jsx#L56-L74](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/App.jsx#L56-L74) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [frontend/src/components/TaskForm.jsx#L49-L68](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/components/InterventieForm.jsx#L49-L68), [frontend/src/components/TaskForm.jsx#L131](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/components/InterventieForm.jsx#L131) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json#L1-L10](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/tw.json#L1-L10), [frontend/src/components/InterventieCard.jsx#L13-L35](https://github.com/Hoboc0p/MotoLog/blob/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8/frontend/src/components/InterventieCard.jsx#L13-L35) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-7-form-and-validation), [ai-log/etapa-07.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-07.md#stage-7-ai-log) | read |
| S7-R8 | commit "Stage 7" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/9b1e76ad285c1b1c4da7b96b82dcd30a4d103da8) | commit history |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | [frontend/src/App.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/App.jsx#L1-L19), [frontend/src/components/Layout.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/components/Layout.jsx#L14-L17) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [frontend/src/components/InterventieCard.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/components/InterventieCard.jsx#L23-L29), [frontend/src/pages/InterventieDetaliuPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/pages/InterventieDetaliuPage.jsx#L1-L65) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [frontend/src/pages/InterventieDetaliuPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/pages/InterventieDetaliuPage.jsx#L13-L40) | refresh /interventii/1, open /interventii/999 |
| S8-R4 | unknown URL shows the app 404 page | [frontend/src/App.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/App.jsx#L15), [frontend/src/pages/NotFoundPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/pages/NotFoundPage.jsx#L1-L11) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [frontend/src/components](https://github.com/Hoboc0p/MotoLog/tree/main/frontend/src/components), [frontend/src/pages](https://github.com/Hoboc0p/MotoLog/tree/main/frontend/src/pages), [frontend/src/index.css](https://github.com/Hoboc0p/MotoLog/blob/main/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /interventii/:id | [frontend/src/components/Layout.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/components/Layout.jsx#L14), [frontend/src/components/InterventieCard.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/components/InterventieCard.jsx#L26), [frontend/src/pages/InterventieDetaliuPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/pages/InterventieDetaliuPage.jsx#L31-L48), [frontend/src/pages/NotFoundPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/c78e27b2a46a9d479d83ebabb7432168450283fa/frontend/src/pages/NotFoundPage.jsx#L5) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-8-routing-and-detail-page), [ai-log/etapa-08.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-08.md#stage-8-ai-log) | read |
| S8-R8 | commit "Stage 8: routing and detail page" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/c78e27b2a46a9d479d83ebabb7432168450283fa) | commit history |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/backend/package.json#L7-L10), [backend/src/server.js](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/backend/src/server.js#L1-L6) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/backend/src/routes/interventii.js#L26-L63) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [backend/src/validation.js](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/backend/src/validation.js#L5-L17) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/frontend/package.json#L1-L28), [frontend/src/api.js](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/frontend/src/api.js#L14-L17) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [backend/src/app.js](https://github.com/Hoboc0p/MotoLog/blob/487014ce67186baeca02a61611db2d2c97e0d197/backend/src/app.js#L7) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-9-own-backend), [ai-log/etapa-09.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-09.md#stage-9-ai-log) | read |
| S9-R7 | commit "Stage 9" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/487014ce67186baeca02a61611db2d2c97e0d197) | commit history |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/database/schema.sql#L13-L41) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/docker-compose.yml#L13-L24) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/backend/src/routes/interventii.js#L8-L13) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [frontend/src/pages/InterventieDetaliuPage.jsx](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/frontend/src/pages/InterventieDetaliuPage.jsx#L45-L148) | try each |
| S10-R5 | no SQL built from client values | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/backend/src/routes/interventii.js#L20-L91) | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/.gitignore#L3), [backend/.env.example](https://github.com/Hoboc0p/MotoLog/blob/5ffca825c3679b237eaec3a88e26145a486733b4/backend/.env.example#L5) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/Hoboc0p/MotoLog/blob/main/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-10-mariadb-and-full-crud), [ai-log/etapa-10.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-10.md#stage-10-ai-log) | read |
| S10-R9 | commit "Stage 10" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/5ffca825c3679b237eaec3a88e26145a486733b4) | commit history |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/routes/auth.js#L38-L46) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/routes/auth.js#L65-L68) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/app.js#L18), [backend/src/middleware/auth.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/middleware/auth.js#L3-L9) | curl without header |
| S11-R4 | two users see different lists | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/routes/interventii.js#L43-L49) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/routes/interventii.js#L21-L41) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [backend/src/routes/interventii.js](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/backend/src/routes/interventii.js#L1-L100) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx](https://github.com/Hoboc0p/MotoLog/blob/5598bd3341ed99732ea2c77efb0476f84fd07d9a/frontend/src/auth/AuthContext.jsx#L10-L23) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/Hoboc0p/MotoLog/blob/main/README.md#stage-11-authentication), [ai-log/etapa-11.md](https://github.com/Hoboc0p/MotoLog/blob/main/ai-log/etapa-11.md#stage-11-ai-log) | read |
| S11-R9 | commit "Stage 11" pushed | [commit](https://github.com/Hoboc0p/MotoLog/commit/5598bd3341ed99732ea2c77efb0476f84fd07d9a) | commit history |