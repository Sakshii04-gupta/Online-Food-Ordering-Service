# Quick Bites – Online Food Ordering Service

Quick Bites is a web-based food ordering project built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB. The frontend is served from the `public` directory, while Express exposes API routes for creating, listing, and updating orders.

## Features visible in this project

- Home, about, menu, login, contact, order, recommendation, and order-tracking pages
- Food images and menu presentation
- Place an order with customer details, selected items, and a payment method
- Store order records in MongoDB
- Retrieve orders and mark an order as fulfilled through API routes

## Tech stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- Database: MongoDB with Mongoose
- Other packages: Axios, CORS, body-parser, Nodemon, Nodemailer

## Project structure

```text
Quick-Bites/
├── models/
│   └── order.js
├── routes/
│   └── orderRoutes.js
├── public/
│   ├── images/
│   ├── index.html
│   ├── menu.html
│   ├── order.html
│   ├── track.html
│   ├── recommendation.html
│   ├── admin.html
│   ├── about.html
│   ├── contact.html
│   ├── login.html
│   └── style.css
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB connection string you configure

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/Online-Food-Ordering-Service.git
   cd Online-Food-Ordering-Service
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start MongoDB locally. The current `server.js` connects to:

   ```text
   mongodb://127.0.0.1:27017/quickbites
   ```

   Ensure MongoDB is running and update the connection configuration if your setup differs.

4. Start the server:

   ```bash
   node server.js
   ```

5. Open `http://localhost:5000` in your browser.

## API routes

The Express order router is mounted at `/api/orders`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders` | Create an order |
| GET | `/api/orders` | Retrieve orders |
| PUT | `/api/orders/:id` | Mark an order as fulfilled |

## Notes before deployment

- This repository is a project/demo, not a production-ready ordering or payment service.
- The current MongoDB connection string is configured directly in `server.js` for local development. For deployment, move it to an environment variable (for example `MONGODB_URI`) and never commit credentials.
- Review and secure the admin/order endpoints before exposing the application publicly. The current routes do not show authentication or authorization middleware.
- A payment method field is stored with an order; the code inspected does not establish integration with a payment gateway.
- `node_modules/` is intentionally excluded. Install dependencies with `npm install`.
- Do not commit real customer data, credentials, private keys, or `.env` files.

## Author

**Sakshi Gupta**
