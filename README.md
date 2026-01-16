# Mongoose REST API

A simple REST API built with Node.js, Express, and MongoDB Atlas for managing users.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mongoose-rest-api
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `config` directory with your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/mongoose-rest-api?retryWrites=true&w=majority
```

Replace `<username>`, `<password>`, and `<cluster>` with your MongoDB Atlas credentials.

## Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Get All Users
```
GET /api/users
```
Returns all users in the database.

### Create a New User
```
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "age": 30
}
```

### Update a User
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "age": 28
}
```

### Delete a User
```
DELETE /api/users/:id
```

## User Schema

```javascript
{
  name: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  age: {
    type: Number,
    default: 18,
    min: 0
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Project Structure

```
mongoose-rest-api/
├── server.js          # Main server file
├── config/
│   └── .env          # Environment variables
├── models/
│   └── User.js       # User schema and model
├── package.json      # Project dependencies
└── README.md         # This file
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `404` - Not Found
- `500` - Server Error

## License

ISC
