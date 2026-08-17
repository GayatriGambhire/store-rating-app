# Store Rating Application

A full-stack web application that allows users to rate registered stores.

The application supports three roles:

- System Administrator
- Normal User
- Store Owner

## Tech Stack

### Frontend
- React.js
- Vite
- Bootstrap
- Axios
- React Router

### Backend
- Node.js
- Express.js
- Sequelize
- JWT Authentication
- bcrypt

### Database
- PostgreSQL

---

## Features

### System Administrator

- Admin dashboard
- View total users
- View total stores
- View total ratings
- Add users
- Add store owners
- Add administrators
- Add stores
- Assign stores to owners
- Search and filter users
- Search and filter stores
- Sort records in ascending/descending order
- View store ratings

### Normal User

- User registration
- Login
- View stores
- Search stores by name
- Search stores by address
- View overall store rating
- Submit rating from 1 to 5
- Update submitted rating
- Change password
- Logout

### Store Owner

- Login
- View owner dashboard
- View average store rating
- View users who submitted ratings
- Change password
- Logout

---

## Project Structure

```text
store-rating-app/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md