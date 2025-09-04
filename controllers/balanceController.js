import User from "../models/User.js";

// Controller for setting the user's initial balance
export const setBalance = async (req, res) => {
  try {
    const { initialBalance } = req.body;

    // Validate the initial balance
    if (typeof initialBalance !== "number" || initialBalance < 0) {
      return res.status(400).json({
        message: "Invalid balance. Please provide a positive number.",
      });
    }

    // Create a new user with the provided balance
    const user = new User({
      initialBalance,
      currentBalance: initialBalance,
      transactions: [],
    });

    // Save the user to the database
    await user.save();

    // Respond with the created user's data
    res.status(200).json({
      message: "User created successfully",
      user: {
        id: user._id,
        initialBalance: user.initialBalance,
        currentBalance: user.currentBalance,
        transactions: user.transactions,
      },
    });
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Controller for adding balance to an existing user
export const addBalance = async (req, res) => {
  try {
    const { amount } = req.body;
    const user = req.user;

    // Validate the amount to be added
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        message: "Invalid balance. Please provide a positive number.",
      });
    }

    // Update the user's balance
    user.currentBalance += amount;

    // Add a transaction record for the income
    user.transactions.push({
      type: "income",
      amount,
      date: new Date(),
    });

    // Save the updated user to the database
    await user.save();

    // Respond with the updated user's data
    res.status(200).json({
      message: "Balance successfully added",
      user: {
        id: user._id,
        currentBalance: user.currentBalance,
        transactions: user.transactions,
      },
    });
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Controller for adding expence to an existing user
export const addExpence = async (req, res) => {
  try {
    const { amount } = req.body;
    const user = req.user;

    // Validate the expense amount
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        message: "Invalid expense amount. Please provide a positive number.",
      });
    }

    // Check if the user has enough balance
    if (user.currentBalance < amount) {
      return res
        .status(400)
        .json({ message: "Insufficient funds for this expense." });
    }

    // Deduct the expense from the user's balance
    user.currentBalance -= amount;

    // Add the expense transaction to the history
    user.transactions.push({
      type: "expense",
      amount,
      date: new Date(),
    });

    // Save the changes to the database
    await user.save();

    res.status(200).json({
      message: "Expense successfully added",
      user: {
        id: user._id,
        currentBalance: user.currentBalance,
        transactions: user.transactions,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Getting users balance
export const getBalance = async (req, res) => {
  try {
    const user = req.user;
    // Respond with balance and transactions
    res.status(200).json({
      currentBalance: user.currentBalance,
      transactions: user.transactions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};
