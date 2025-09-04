import express from "express";
import { adminLogin } from "../controllers/adminController.js";

const adminRouter = express.Router();

// Public route - Login
adminRouter.post("/login", adminLogin);

// Protected test route (only accessible by admin)
// adminRouter.get("/dashboard", verifyAdminToken, (req, res) => {
//   res.json({ success: true, message: "Welcome Admin", admin: req.admin });
// });

export default adminRouter;
