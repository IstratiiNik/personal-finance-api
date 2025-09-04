import User from "../models/User.js";

// Middleware to check if user exists by userId
export async function checkUser(req, res, next) {
  // Get userId from request body (for POST) or params (for GET)
  const userId =
    (req.body && req.body.userId) || (req.params && req.params.userId);

  // If userId is not provided, return error
  if (!userId) {
    return res.status(400).json({ message: "userId is required." });
  }

  // Find user in the database by userId
  const user = await User.findById(userId);

  // If user does not exist, return error
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  // Attach user to request object for further use in controllers
  req.user = user;
  next();
}
