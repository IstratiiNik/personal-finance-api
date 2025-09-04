# Personal Finance API

A simple RESTful API for tracking user balances, incomes, and expenses.

## Features

- Set initial balance for a user
- Add income to user balance
- Add expense and update user balance
- Get current balance and transaction history

## Technologies

- Node.js
- Express
- MongoDB (Mongoose)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or cloud)

### Installation

```bash
git clone https://github.com/yourusername/personal-finance-api.git
cd personal-finance-api
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URL=mongodb://localhost:27017/personal-finance
PORT=3000
```

### Running the Server

```bash
npm start
```

## API Endpoints

### Set Initial Balance

`POST /set-balance`

**Body:**

```json
{
  "initialBalance": 1000
}
```

### Add Income

`POST /add-balance`

**Body:**

```json
{
  "userId": "USER_ID",
  "amount": 500
}
```

### Add Expense

`POST /add-expense`

**Body:**

```json
{
  "userId": "USER_ID",
  "amount": 200
}
```

### Get Balance & Transactions

`GET /balance/:userId`

**Response:**

```json
{
  "currentBalance": 1300,
  "transactions": [
    {
      "type": "income",
      "amount": 500,
      "date": "2025-09-04T12:34:56.789Z"
    },
    {
      "type": "expense",
      "amount": 200,
      "date": "2025-09-04T13:00:00.000Z"
    }
  ]
}
```
