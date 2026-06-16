import express from 'express'
import { login, signup, updateProfile } from '../controllers/userController.js';
import { addExpense, getExpenses } from '../controllers/expenseController.js';
const router=express.Router();

router.put('/updateprofile', updateProfile);
router.post('/signup',signup)
router.post('/login',login)

router.get("/getexpenses/:email", getExpenses);
router.post("/addexpense", addExpense);

export default router;