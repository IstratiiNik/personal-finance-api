import express from "express";
import { checkUser } from "../middleware/checkUser.js";
import {
  addBalance,
  addExpence,
  getBalance,
  setBalance,
} from "../controllers/balanceController.js";

const router = express.Router();

// Route for setting the user's initial balance
router.post("/set-balance", setBalance);

// Route for adding balance to an existing user
router.post("/add-balance", checkUser, addBalance);

// Route for adding an expense to an existing user
router.post("/add-expense", checkUser, addExpence);

// Route for getting user's balance
router.get("/balance/:userId", checkUser, getBalance);

export default router;
