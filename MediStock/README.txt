MediStock | Medical Inventory Management

Run the app
Install Node.js 22.13 or newer. In this folder run:

1. npm install
2. npm run dev
3. Open the local URL printed by Vite.

The dev command starts the React frontend and Express API together. For a production build, run npm run build and then npm start. The Express server serves the built app and API on port 3001 by default.
When deploying behind HTTPS, configure HOST=0.0.0.0 and COOKIE_SECURE=true. Keep the development server and the whole data directory private.

Storage
The server creates data/db.json on startup. Each entry under accounts contains one pharmacy's shop, location, owner, medicines, suppliers and transaction history. The app reads the file when loading a signed-in account and replaces it on each successful save. Demo changes remain temporary.
data/medistock.sqlite stores the sign-in records, sessions, account keys and previous inventory archives. Stop the server and back up both files together. Restoring only one file can break the account mapping. If db.json is missing after migration, restore the matching backup before starting the server.
MEDISTOCK_DB_PATH can point to a SQLite file in a separate data directory. The JSON file is created alongside it. Use a separate directory for each database. The special :memory: setting keeps both stores in memory for tests.

Try it
1. Select Try live demo to explore sample records. Demo changes disappear on exit or refresh. To save real stock, create an account with an email address and a password of at least 8 characters. New accounts start empty.
2. Open Settings to change the pharmacy name, location and administrator.
3. In Add Medicine, choose a name from the list or enter a new one. Selecting a previous medicine copies the latest batch's price, supplier and reorder level for review. Enter the actual batch number and expiry date from the pack. Select or enter quantities and add a supplier directly if needed.
4. Select a medicine row. Use Restock to record a purchase or Record Sale to deduct units. Opening balances and edits are inventory corrections and do not appear as transactions.
5. Stock Alerts shows batches at or below the reorder level, batches expiring within 30 days and expired stock. Expired batches cannot be sold.
6. Use Export for CSV files. If another tab saves changes, reload before entering more records.
7. On the dashboard, select 7 or 14 days to compare units purchased and sold. Hover over or focus a day for exact totals. Expiring soon lists the nearest expiry dates first.

Project files
src/main.jsx starts the React app.
src/App.jsx contains the React interface.
src/api.js connects the interface to the backend API.
src/data.js contains name suggestions, demo data, alert rules, dates and CSV export.
server/inventory.js separates older sample records from account data.
server/store.js handles JSON storage and imports existing SQLite inventory once. Run node --test to check migration and saves.
server/index.js contains the Express API, authentication and SQLite setup.
vite.config.js proxies API requests to Express during development.
assets contains fonts, icons, illustrations and license notices.
assets/IMAGES.md lists the local generated images and prompts. Medicine thumbnails illustrate dosage forms only. Identify stock by the label and batch number.

Demo limits
The JSON store is designed for a small local installation. It reads and rewrites the full document on each save. Passwords are stored as scrypt hashes in SQLite, and the server uses an HTTP-only session cookie. This project does not include email verification, password recovery, automatic backups or production deployment configuration. Use HTTPS and set COOKIE_SECURE=true when hosting publicly.
Each inventory row represents a batch. Units on hand sums all recorded physical stock, including expired stock until it is removed. Inventory value uses stock multiplied by the saved unit price. Transaction prices are stored separately. No external pharmacy or pricing service is connected.

Older accounts
When the full original sample ledger is detected, MediStock excludes unchanged example batches and their demo transactions from live totals. It keeps newly entered batches, manual corrections and custom suppliers. A saved batch linked only to a sample supplier becomes unassigned. The complete original inventory remains available from Settings as a JSON download. Migration keeps existing SQLite inventory rows intact and uses db.json for subsequent inventory changes.
