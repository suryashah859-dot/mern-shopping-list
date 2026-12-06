# MERN Shopping List

A beginner-friendly full-stack shopping list application built with **MongoDB, Express, React, and Node.js**. This is an independent implementation using the same general learning concept as [Brad Traversy's MERN Shopping List](https://github.com/bradtraversy/mern_shopping_list), not a copy of its source files.

## Features
- Add shopping items
- View all items
- Mark items as purchased / unpurchased
- Delete items
- Persistent storage with MongoDB
- Responsive React interface
- REST API with Express and Mongoose

## Tech stack
- Frontend: React, Vite, Axios
- Backend: Node.js, Express
- Database: MongoDB, Mongoose

## Requirements
- Node.js 18+
- npm
- MongoDB local installation or a MongoDB Atlas connection string

## Setup

1. Extract this ZIP and open the project folder in VS Code.
2. Install root and app dependencies:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

3. Create `server/.env` by copying `server/.env.example` and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_shopping_list
```

4. Start MongoDB (if using a local database).
5. Start both applications from the project root:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api/items

You can also run them separately with `npm run server` and `npm run client`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Get all shopping items |
| POST | `/api/items` | Create an item (`{ "name": "Milk" }`) |
| PATCH | `/api/items/:id` | Toggle purchased state |
| DELETE | `/api/items/:id` | Delete an item |

## Suggested portfolio improvements
Try implementing these yourself before presenting this as a portfolio project:
- User registration and login with JWT
- Separate lists for different users
- Categories, quantities, and due dates
- Search, sorting, and filters
- Unit and API tests
- Deployment and a live demo

## Attribution and portfolio honesty
This project was created as a learning starter and takes inspiration from the shopping-list concept demonstrated in [Brad Traversy's repository](https://github.com/bradtraversy/mern_shopping_list). Give credit when sharing work influenced by another project. Do not claim tutorial/reference code as entirely original; describe the features you personally implemented and understand. Review the reference repository's license and preserve any required notices if you reuse its code.

## License
This starter project is provided for learning and modification. Third-party packages retain their own licenses.
