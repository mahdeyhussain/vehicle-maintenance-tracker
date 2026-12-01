# Vehicle Maintenance Tracker

A secure CRUD web application for logging vehicle maintenance, built with **Node.js, Express, MongoDB Atlas, Mongoose and EJS** for INFR3120 Assignment 3.

- **Live site (Render):** https://vehicle-maintenance-tracker-9sq2.onrender.com/
- **GitHub repository:** https://github.com/mahdeyhussain/vehicle-maintenance-tracker

> Hosted on Render's free plan, so the site sleeps after about 15 minutes without visitors. The first visit can take 30-50 seconds to wake it up.

## About the App

The Vehicle Maintenance Tracker lets a user keep a full service history for their vehicles in one place. Each record stores the vehicle, service type, service date, mileage, cost, shop and notes. Users can:

- **Create** a new service record with the Add Record form
- **Read** all records in a table on the Service Records page
- **Update** any record with the Edit form (pre-filled with the current values)
- **Delete** a record, after confirming in a **delete confirmation message**

## Technologies

- **Node.js** and **Express** - server and routing
- **Express Generator** - generated the starting project
- **MongoDB Atlas** - cloud database
- **Mongoose** - schema, model and database queries
- **EJS** - view templates with shared partials
- **Bootstrap 5** and **Font Awesome** - layout, components and icons
- **dotenv** - loads the database connection string from `.env`
- **Render** - cloud hosting

## Project Structure

```
vehicle-maintenance-tracker/
├── server.js                 (starts the HTTP server)
├── config/
│   ├── app.js                (Express setup, database connection, routes, error handler)
│   └── db.js                 (database config: reads MONGO_URI from .env)
├── models/
│   └── maintenance.js        (Mongoose schema and model for a service record)
├── routes/
│   ├── index.js              (home / splash page)
│   └── maintenance.js        (all CRUD routes)
├── views/
│   ├── partials/             (header.ejs, main_nav.ejs, footer.ejs - shared on every page)
│   ├── maintenance/          (list.ejs, add.ejs, edit.ejs)
│   ├── index.ejs             (splash page)
│   └── error.ejs
├── public/
│   ├── content/app.css       (my own CSS)
│   ├── script/app.js         (front-end JavaScript)
│   └── asset/images/
├── .env                      (NOT in the repo - holds the database username and password)
└── .gitignore                (ignores node_modules and .env)
```

## Routes

| Operation | Method and URL | Mongoose method |
|---|---|---|
| Home (splash page) | GET `/` and `/home` | - |
| **Read** - list all records | GET `/maintenance` | `Maintenance.find()` |
| **Create** - show form | GET `/maintenance/add` | - |
| **Create** - save record | POST `/maintenance/add` | `new Maintenance({...}).save()` |
| **Update** - show filled form | GET `/maintenance/edit/:id` | `Maintenance.findById()` |
| **Update** - save changes | POST `/maintenance/edit/:id` | `Maintenance.findByIdAndUpdate()` |
| **Delete** - remove record | GET `/maintenance/delete/:id` | `Maintenance.findByIdAndDelete()` |

The delete button uses JavaScript's `confirm()` so the user must click **OK** before a record is deleted. Clicking **Cancel** stops the link.

## Security: Protecting Database Credentials

- The MongoDB Atlas connection string (including my database username and password) is stored in a **`.env`** file, not in the code.
- **`.gitignore`** lists `.env` (and `node_modules`), so the file is never uploaded to GitHub.
- **`dotenv`** loads `.env` into `process.env` when the app starts. **`config/db.js`** reads `process.env.MONGO_URI`, and `config/app.js` uses it to connect with Mongoose. The credentials are in a config file, not in `app.js`.
- On Render, `MONGO_URI` is set as an **environment variable** in the Render dashboard, since `.env` is not in the repository.

## Running Locally

1. `npm install`
2. Create a `.env` file in the project root containing:
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   ```
3. `npm start`, then open http://localhost:3000

## Design

- **Third-party stylesheets:** **Bootstrap 5** (https://getbootstrap.com) and **Font Awesome Free** (https://fontawesome.com), installed with npm and served from `node_modules`. Both are also referenced in a comment in `views/partials/header.ejs`.
- **My own CSS** is in `public/content/app.css`. It gives the app a "garage" theme (charcoal, slate and amber) that is different from the in-class example: a gradient navbar with an amber border, a hero splash page, feature cards with hover effects, and custom amber buttons made by overriding Bootstrap's button CSS variables.

## External Code and Credits

- **INFR3120 class project (CRUD Part 1):** the `config` folder structure, `server.js`, `config/db.js`, the Mongoose connection code, the model pattern and the `await Model.find()` Read route follow the class example.
- **Bootstrap 5 documentation** (https://getbootstrap.com/docs/5.3/) - navbar (collapse), grid, cards, tables, alerts and form classes follow the documentation examples.
- **Font Awesome Free** (https://fontawesome.com) - icons.
- **Mongoose documentation** (https://mongoosejs.com/docs/) - `findById`, `findByIdAndUpdate` and `findByIdAndDelete` for the Update and Delete operations.
- **EJS** (https://ejs.co) - `<%- include() %>` for the shared partials.
- All other code is my own.